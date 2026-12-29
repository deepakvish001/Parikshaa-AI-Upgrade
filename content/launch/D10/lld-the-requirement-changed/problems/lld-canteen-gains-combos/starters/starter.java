import java.io.*;
import java.util.*;

interface Deal {
    String name();
    Map<String, Integer> needs();
    int cost(int separate);
}

class Combo implements Deal {
    Combo(String name, Map<String, Integer> needs, int price) {} // TODO: a deal with a fixed price

    public String name() { return ""; }

    public Map<String, Integer> needs() { return new HashMap<>(); }

    public int cost(int separate) { return 0; }
}

class Canteen {
    Map<String, Integer> prices = new HashMap<>();
    Map<String, Map<String, Integer>> orders = new HashMap<>(); // order -> item -> plates
    Map<String, Integer> closedTotals = new HashMap<>();
    Map<String, List<String>> closedReceipts = new HashMap<>();

    void setPrice(String item, int price) { prices.put(item, price); }

    void addDeal(Deal deal) {} // new: not known to the canteen yet

    boolean add(String order, String item, int count) {
        if (closedTotals.containsKey(order) || !prices.containsKey(item)) return false;
        if (!orders.containsKey(order)) orders.put(order, new LinkedHashMap<>());
        orders.get(order).merge(item, count, Integer::sum);
        return true;
    }

    boolean remove(String order, String item, int count) {
        if (closedTotals.containsKey(order) || !orders.containsKey(order)) return false;
        Map<String, Integer> plates = orders.get(order);
        int have = plates.getOrDefault(item, 0);
        if (have < count) return false;
        if (have == count) plates.remove(item);
        else plates.put(item, have - count);
        return true;
    }

    int total(String order) {
        if (closedTotals.containsKey(order)) return closedTotals.get(order);
        if (!orders.containsKey(order)) return 0;
        int amount = 0;
        for (var e : orders.get(order).entrySet()) amount += prices.get(e.getKey()) * e.getValue();
        return amount;
    }

    List<String> receipt(String order) {
        if (closedReceipts.containsKey(order)) return new ArrayList<>(closedReceipts.get(order));
        List<String> lines = new ArrayList<>();
        if (!orders.containsKey(order)) return lines;
        for (var e : orders.get(order).entrySet()) {
            int amount = prices.get(e.getKey()) * e.getValue();
            lines.add(e.getKey() + ":" + e.getValue() + ":" + amount);
        }
        return lines;
    }

    boolean close(String order) {
        if (closedTotals.containsKey(order) || !orders.containsKey(order)) return false;
        int amount = total(order);
        List<String> lines = receipt(order);
        closedTotals.put(order, amount);
        closedReceipts.put(order, lines);
        return true;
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
