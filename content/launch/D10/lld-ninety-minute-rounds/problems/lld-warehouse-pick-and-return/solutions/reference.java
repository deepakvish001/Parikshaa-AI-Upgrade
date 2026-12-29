import java.io.*;
import java.util.*;

interface Walk {
    int rank(String rack, int pieces);
}

class Rack {
    final String name;
    private int free;
    private final Map<String, Integer> goods = new TreeMap<>();

    Rack(String name, int room) {
        this.name = name;
        this.free = room;
    }

    int free() { return free; }

    int pieces(String item) { return goods.getOrDefault(item, 0); }

    void add(String item, int quantity) {
        goods.merge(item, quantity, Integer::sum);
        free -= quantity;
    }

    void take(String item, int quantity) {
        if (pieces(item) == quantity) goods.remove(item);
        else goods.merge(item, -quantity, Integer::sum);
        free += quantity;
    }

    List<String> rows() {
        List<String> rows = new ArrayList<>();
        goods.forEach((item, n) -> rows.add(item + ":" + n));
        return rows;
    }
}

class Order {
    private final Map<String, Integer> promised = new LinkedHashMap<>();
    private final Map<String, Integer> returned = new HashMap<>();
    private boolean picked = false;

    boolean picked() { return picked; }

    void close() { picked = true; }

    Set<String> items() { return promised.keySet(); }

    int promised(String item) { return promised.getOrDefault(item, 0); }

    void promise(String item, int quantity) { promised.merge(item, quantity, Integer::sum); }

    boolean mayReturn(String item, int quantity) {
        return returned.getOrDefault(item, 0) + quantity <= promised(item);
    }

    void addReturn(String item, int quantity) { returned.merge(item, quantity, Integer::sum); }
}

class Warehouse {
    private final Walk walk;
    private final Map<String, Rack> racks = new LinkedHashMap<>();
    private final Map<String, Order> orders = new HashMap<>();
    private final Map<String, Integer> damaged = new HashMap<>();

    Warehouse(Walk walk) { this.walk = walk; }

    boolean addRack(String rack, int room) { return racks.putIfAbsent(rack, new Rack(rack, room)) == null; }

    List<String> putAway(String item, int quantity) {
        List<String> rows = new ArrayList<>();
        List<Rack> order = new ArrayList<>(racks.values());
        order.sort(Comparator.comparing(r -> r.pieces(item) == 0));
        int free = 0;
        for (Rack r : order) free += r.free();
        if (free < quantity) return rows;
        for (Rack r : order) {
            int part = Math.min(quantity, r.free());
            if (part == 0) continue;
            r.add(item, part);
            quantity -= part;
            rows.add(r.name + ":" + part);
        }
        return rows;
    }

    int available(String item) {
        int left = 0;
        for (Rack r : racks.values()) left += r.pieces(item);
        for (Order o : orders.values()) if (!o.picked()) left -= o.promised(item);
        return left;
    }

    private Order open(String order) {
        Order found = orders.get(order);
        return found == null || found.picked() ? null : found;
    }

    boolean reserve(String order, String item, int quantity) {
        if (available(item) < quantity || (orders.containsKey(order) && open(order) == null)) return false;
        orders.computeIfAbsent(order, o -> new Order()).promise(item, quantity);
        return true;
    }

    List<String> pick(String order) {
        List<String> rows = new ArrayList<>();
        Order found = open(order);
        if (found == null) return rows;
        for (String item : found.items()) {
            Map<Rack, Integer> rank = new LinkedHashMap<>();
            for (Rack r : racks.values())
                if (r.pieces(item) > 0) rank.put(r, walk.rank(r.name, r.pieces(item)));
            List<Rack> way = new ArrayList<>(rank.keySet());
            way.sort(Comparator.comparing(rank::get));
            int need = found.promised(item);
            for (Rack r : way) {
                int part = Math.min(need, r.pieces(item));
                if (part == 0) break;
                r.take(item, part);
                need -= part;
                rows.add(r.name + ":" + item + ":" + part);
            }
        }
        found.close();
        return rows;
    }

    boolean cancel(String order) {
        if (open(order) == null) return false;
        orders.remove(order);
        return true;
    }

    String takeBack(String order, String item, int quantity, boolean good) {
        Order found = orders.get(order);
        if (found == null || !found.picked()) return "unknown";
        if (!found.mayReturn(item, quantity)) return "many";
        if (good && putAway(item, quantity).isEmpty()) return "full";
        if (!good) damaged.merge(item, quantity, Integer::sum);
        found.addReturn(item, quantity);
        return "ok";
    }

    int damaged(String item) { return damaged.getOrDefault(item, 0); }

    List<String> show(String rack) {
        return racks.containsKey(rack) ? racks.get(rack).rows() : new ArrayList<>();
    }
}

// ---- The program around your classes. ----
public class Main {
    static Walk walk(String kind, Map<String, Integer> steps) {
        if (kind.equals("nearest")) return (rack, pieces) -> steps.get(rack);
        if (kind.equals("fullest")) return (rack, pieces) -> -pieces;
        return (rack, pieces) -> pieces;
    }

    static String say(boolean b) { return b ? "yes" : "no"; }

    static String say(List<String> rows) {
        String text = rows.isEmpty() ? "-" : String.join(" ", rows);
        rows.clear();
        return text;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Warehouse house = null;
        Map<String, Integer> steps = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), a = in.next();
            if (name.equals("house")) {
                steps = new HashMap<>();
                house = new Warehouse(walk(a, steps));
                continue;
            }
            switch (name) {
                case "rack" -> {
                    boolean added = house.addRack(a, in.nextInt());
                    int far = in.nextInt();
                    if (added) steps.put(a, far);
                    out.append(say(added));
                }
                case "put" -> out.append(say(house.putAway(a, in.nextInt())));
                case "available" -> out.append(house.available(a));
                case "damaged" -> out.append(house.damaged(a));
                case "show" -> out.append(say(house.show(a)));
                case "reserve" -> out.append(say(house.reserve(a, in.next(), in.nextInt())));
                case "pick" -> out.append(say(house.pick(a)));
                case "cancel" -> out.append(say(house.cancel(a)));
                default -> out.append(house.takeBack(a, in.next(), in.nextInt(), in.next().equals("good")));
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
