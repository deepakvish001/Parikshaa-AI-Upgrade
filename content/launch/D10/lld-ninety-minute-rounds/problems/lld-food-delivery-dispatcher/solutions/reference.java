import java.io.*;
import java.util.*;

interface RiderRule {
    int cost(int steps, int done);
}

interface Log {
    void assigned(String order, String rider);
}

class Nearest implements RiderRule {
    public int cost(int steps, int done) { return steps; }
}

class FewestDone implements RiderRule {
    public int cost(int steps, int done) { return done; }
}

class Rider {
    final String name;
    int x, y, done = 0;
    boolean resting = false;
    Order order = null;

    Rider(String name, int x, int y) {
        this.name = name;
        this.x = x;
        this.y = y;
    }

    boolean isFree() { return order == null && !resting; }

    int stepsTo(Order order) { return Math.abs(x - order.fromX) + Math.abs(y - order.fromY); }
}

class Order {
    final String id;
    final int fromX, fromY, toX, toY;
    String state = "waiting";
    Rider rider = null;

    Order(String id, int fromX, int fromY, int toX, int toY) {
        this.id = id;
        this.fromX = fromX;
        this.fromY = fromY;
        this.toX = toX;
        this.toY = toY;
    }

    boolean isClosed() { return state.equals("done") || state.equals("cancelled"); }

    /** Ends the order and returns the rider who had it, or null. */
    Rider close(String state) {
        Rider had = rider;
        this.state = state;
        rider = null;
        if (had != null) had.order = null;
        return had;
    }
}

class Dispatcher {
    private final Log log;
    private final Map<String, Rider> riders = new LinkedHashMap<>();
    private final Map<String, Order> orders = new HashMap<>();
    private final Deque<Order> waiting = new ArrayDeque<>();
    private RiderRule rule;

    Dispatcher(RiderRule rule, Log log) {
        this.rule = rule;
        this.log = log;
    }

    void setRule(RiderRule rule) { this.rule = rule; }

    boolean addRider(String name, int x, int y) {
        if (riders.containsKey(name)) return false;
        Rider rider = new Rider(name, x, y);
        riders.put(name, rider);
        serve(rider);
        return true;
    }

    String order(String id, int fromX, int fromY, int toX, int toY) {
        if (orders.containsKey(id)) return "no";
        Order order = new Order(id, fromX, fromY, toX, toY);
        orders.put(id, order);
        Rider best = null;
        int lowest = 0;
        for (Rider rider : riders.values()) {
            if (!rider.isFree()) continue;
            int cost = rule.cost(rider.stepsTo(order), rider.done);
            if (best == null || cost < lowest) {
                best = rider;
                lowest = cost;
            }
        }
        if (best == null) waiting.add(order);
        else assign(order, best);
        return order.state;
    }

    private void assign(Order order, Rider rider) {
        order.rider = rider;
        rider.order = order;
        order.state = "on:" + rider.name;
        log.assigned(order.id, rider.name);
    }

    /** Every way to become free ends here. */
    private void serve(Rider rider) {
        if (rider.isFree() && !waiting.isEmpty()) assign(waiting.poll(), rider);
    }

    boolean delivered(String id) {
        Order order = orders.get(id);
        if (order == null || order.rider == null) return false;
        Rider rider = order.close("done");
        rider.x = order.toX;
        rider.y = order.toY;
        rider.done++;
        serve(rider);
        return true;
    }

    boolean cancel(String id) {
        Order order = orders.get(id);
        if (order == null || order.isClosed()) return false;
        Rider rider = order.close("cancelled");
        if (rider == null) waiting.remove(order);
        else serve(rider);
        return true;
    }

    boolean rest(String rider) { return setResting(rider, true); }

    boolean back(String rider) { return setResting(rider, false); }

    private boolean setResting(String name, boolean resting) {
        Rider rider = riders.get(name);
        if (rider == null || rider.resting == resting) return false;
        rider.resting = resting;
        serve(rider);
        return true;
    }

    String status(String id) { return orders.containsKey(id) ? orders.get(id).state : "unknown"; }
}

// ---- The program around your classes. ----
class Mixed implements RiderRule {
    private final int weight;

    Mixed(int weight) { this.weight = weight; }

    public int cost(int steps, int done) { return steps + weight * done; }
}

class Diary implements Log {
    final List<String> entries = new ArrayList<>();

    public void assigned(String order, String rider) { entries.add(order + ">" + rider); }
}

public class Main {
    static String text(boolean b) { return b ? "yes" : "no"; }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Diary diary = new Diary();
        Dispatcher desk = new Dispatcher(new Nearest(), diary);
        for (int q = in.nextInt(); q > 0; q--) {
            String said = null;
            switch (in.next()) {
                case "nearest" -> desk.setRule(new Nearest());
                case "fewest" -> desk.setRule(new FewestDone());
                case "mixed" -> desk.setRule(new Mixed(in.nextInt()));
                case "log" -> {
                    said = diary.entries.isEmpty() ? "-" : String.join(" ", diary.entries);
                    diary.entries.clear();
                }
                case "rider" -> said = text(desk.addRider(in.next(), in.nextInt(), in.nextInt()));
                case "order" -> said = desk.order(in.next(), in.nextInt(), in.nextInt(), in.nextInt(), in.nextInt());
                case "delivered" -> said = text(desk.delivered(in.next()));
                case "cancel" -> said = text(desk.cancel(in.next()));
                case "rest" -> said = text(desk.rest(in.next()));
                case "back" -> said = text(desk.back(in.next()));
                default -> said = desk.status(in.next());
            }
            if (said != null) out.append(said).append('\n');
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
