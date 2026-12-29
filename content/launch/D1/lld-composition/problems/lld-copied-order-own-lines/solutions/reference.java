import java.io.*;
import java.util.*;

class Line {
    String item;
    long price, quantity;

    Line(String item, long price, long quantity) {
        this.item = item;
        this.price = price;
        this.quantity = quantity;
    }
}

class Order {
    private final List<Line> lines = new ArrayList<>();

    private Line find(String item) {
        for (Line x : lines) if (x.item.equals(item)) return x;
        return null;
    }

    void addItem(String item, long price, long quantity) {
        Line line = find(item);
        if (line != null) line.quantity += quantity;
        else lines.add(new Line(item, price, quantity));
    }

    boolean setQuantity(String item, long quantity) {
        Line line = find(item);
        if (line == null) return false;
        line.quantity = quantity;
        if (quantity == 0) lines.remove(line);
        return true;
    }

    long total() {
        long sum = 0;
        for (Line x : lines) sum += x.price * x.quantity;
        return sum;
    }

    List<Line> lines() {
        List<Line> fresh = new ArrayList<>();
        for (Line x : lines) fresh.add(new Line(x.item, x.price, x.quantity));
        return fresh;
    }

    Order copy() {
        Order other = new Order();
        other.lines.addAll(lines());
        return other;
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Order> orders = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            Order order = orders.computeIfAbsent(in.next(), k -> new Order());
            switch (name) {
                case "add" -> order.addItem(in.next(), in.nextLong(), in.nextLong());
                case "set" -> out.append(order.setQuantity(in.next(), in.nextLong()) ? "yes\n" : "no\n");
                case "total" -> out.append(order.total()).append('\n');
                case "show" -> {
                    List<String> words = new ArrayList<>();
                    for (Line x : order.lines()) words.add(x.item + ":" + x.price + ":" + x.quantity);
                    out.append(words.isEmpty() ? "-" : String.join(" ", words)).append('\n');
                }
                case "scribble" -> {
                    List<Line> lines = order.lines();
                    for (Line x : lines) x.quantity = 0;
                    lines.clear();
                }
                default -> orders.put(in.next(), order.copy());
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
