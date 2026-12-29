import java.io.*;
import java.util.*;

class Line {
    String name;
    long price;
    int quantity;

    Line(String name, long price, int quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }
}

class Cart {
    Cart() {} // TODO

    boolean add(String name, long price, int quantity) { return false; }

    boolean change(String name, int quantity) { return false; }

    boolean remove(String name) { return false; }

    long total() { return 0; }

    List<Line> lines() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Cart cart = new Cart();
        List<Line> mine = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "add" -> out.append(cart.add(in.next(), in.nextLong(), in.nextInt()) ? "yes\n" : "no\n");
                case "change" -> out.append(cart.change(in.next(), in.nextInt()) ? "yes\n" : "no\n");
                case "remove" -> out.append(cart.remove(in.next()) ? "yes\n" : "no\n");
                case "total" -> out.append(cart.total()).append('\n');
                case "edit" -> {
                    int i = in.nextInt(), quantity = in.nextInt();
                    if (i <= mine.size()) mine.get(i - 1).quantity = quantity;
                }
                case "empty" -> mine.clear();
                default -> {
                    if (name.equals("lines")) mine = cart.lines();
                    StringJoiner row = new StringJoiner(" ").setEmptyValue("-");
                    for (Line x : mine) row.add(x.name + ":" + x.price + ":" + x.quantity);
                    out.append(row).append('\n');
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
