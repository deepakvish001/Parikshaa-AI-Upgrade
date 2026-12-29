import java.io.*;
import java.util.*;

interface Deal {
    String name();
    Map<String, Integer> needs();
    int cost(int separate);
}

class Combo implements Deal {
    private final String name;
    private final Map<String, Integer> needs;
    private final int price;

    Combo(String name, Map<String, Integer> needs, int price) {
        this.name = name;
        this.needs = new HashMap<>(needs);
        this.price = price;
    }

    public String name() { return name; }

    public Map<String, Integer> needs() { return new HashMap<>(needs); }

    public int cost(int separate) { return price; }
}

class Canteen {
    private static class Line {
        final String name;
        final int count, amount;

        Line(String name, int count, int amount) {
            this.name = name;
            this.count = count;
            this.amount = amount;
        }
    }

    private final Map<String, Integer> prices = new HashMap<>();
    private final List<Deal> deals = new ArrayList<>();
    private final Map<String, Map<String, Integer>> orders = new HashMap<>(); // order -> item -> plates
    private final Map<String, List<Line>> closed = new HashMap<>(); // order -> its lines, fixed

    void setPrice(String item, int price) { prices.put(item, price); }

    void addDeal(Deal deal) { deals.add(deal); }

    boolean add(String order, String item, int count) {
        if (closed.containsKey(order) || !prices.containsKey(item)) return false;
        orders.computeIfAbsent(order, o -> new LinkedHashMap<>()).merge(item, count, Integer::sum);
        return true;
    }

    boolean remove(String order, String item, int count) {
        if (closed.containsKey(order) || !orders.containsKey(order)) return false;
        Map<String, Integer> plates = orders.get(order);
        int have = plates.getOrDefault(item, 0);
        if (have < count) return false;
        if (have == count) plates.remove(item);
        else plates.put(item, have - count);
        return true;
    }

    int total(String order) {
        int sum = 0;
        for (Line line : lines(order)) sum += line.amount;
        return sum;
    }

    List<String> receipt(String order) {
        List<String> out = new ArrayList<>();
        for (Line line : lines(order)) out.add(line.name + ":" + line.count + ":" + line.amount);
        return out;
    }

    boolean close(String order) {
        if (closed.containsKey(order) || !orders.containsKey(order)) return false;
        closed.put(order, lines(order));
        return true;
    }

    private List<Line> lines(String order) {
        if (closed.containsKey(order)) return closed.get(order);
        Map<String, Integer> left = new LinkedHashMap<>(orders.getOrDefault(order, Map.of()));
        List<Line> lines = new ArrayList<>();
        for (Deal deal : deals) {
            Map<String, Integer> needs = deal.needs();
            int times = Integer.MAX_VALUE;
            for (var e : needs.entrySet()) times = Math.min(times, left.getOrDefault(e.getKey(), 0) / e.getValue());
            if (times == 0) continue;
            int separate = 0;
            for (var e : needs.entrySet()) separate += prices.get(e.getKey()) * e.getValue();
            int cost = deal.cost(separate);
            if (cost >= separate) continue;
            for (var e : needs.entrySet()) left.merge(e.getKey(), -times * e.getValue(), Integer::sum);
            lines.add(new Line(deal.name(), times, times * cost));
        }
        for (var e : left.entrySet())
            if (e.getValue() > 0) lines.add(new Line(e.getKey(), e.getValue(), e.getValue() * prices.get(e.getKey())));
        return lines;
    }
}

// ---- The program around your classes. ----
class PercentDeal implements Deal {
    private final String name;
    private final Map<String, Integer> needs;
    private final int percent;

    PercentDeal(String name, Map<String, Integer> needs, int percent) {
        this.name = name;
        this.needs = new HashMap<>(needs);
        this.percent = percent;
    }

    public String name() { return name; }

    public Map<String, Integer> needs() { return new HashMap<>(needs); }

    public int cost(int separate) { return separate - separate * percent / 100; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Canteen canteen = new Canteen();
        Map<String, Integer> needs = new HashMap<>(); // one map, used again for every deal
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            switch (command) {
                case "price" -> canteen.setPrice(name, in.nextInt());
                case "combo", "percent" -> {
                    int number = in.nextInt();
                    needs.clear();
                    for (int k = in.nextInt(); k > 0; k--) needs.put(in.next(), in.nextInt());
                    canteen.addDeal(command.equals("combo") ? new Combo(name, needs, number) : new PercentDeal(name, needs, number));
                }
                case "add" -> out.append(canteen.add(name, in.next(), in.nextInt()) ? "yes\n" : "no\n");
                case "remove" -> out.append(canteen.remove(name, in.next(), in.nextInt()) ? "yes\n" : "no\n");
                case "close" -> out.append(canteen.close(name) ? "yes\n" : "no\n");
                case "total" -> out.append(canteen.total(name)).append('\n');
                default -> {
                    List<String> lines = canteen.receipt(name);
                    out.append(lines.isEmpty() ? "-" : String.join(" ", lines)).append('\n');
                }
            }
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
