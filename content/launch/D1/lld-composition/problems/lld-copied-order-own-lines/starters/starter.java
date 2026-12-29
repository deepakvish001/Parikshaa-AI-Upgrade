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
    void addItem(String item, long price, long quantity) {} // TODO

    boolean setQuantity(String item, long quantity) { return false; }

    long total() { return 0; }

    List<Line> lines() { return new ArrayList<>(); }

    Order copy() { return new Order(); }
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
