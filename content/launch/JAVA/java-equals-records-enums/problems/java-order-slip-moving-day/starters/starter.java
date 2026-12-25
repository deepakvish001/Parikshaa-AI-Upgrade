import java.io.*;
import java.util.*;

public class Main {
    // Write the classes OrderKey and OrderBook.
    static class OrderKey {
        OrderKey(String name, int day) {}
        int day() { return 0; }
        void setDay(int day) {}
    }
    static class OrderBook {
        boolean add(OrderKey key, int amount) { return false; }
        boolean move(OrderKey key, int day) { return false; }
        int amountOf(OrderKey key) { return -1; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        OrderBook book = new OrderBook();
        List<OrderKey> slips = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int type = in.nextInt();
            if (type == 1) {
                OrderKey key = new OrderKey(in.next(), in.nextInt());
                if (book.add(key, in.nextInt())) {
                    slips.add(key);
                    out.append(slips.size());
                } else out.append("taken");
            } else if (type == 2) {
                OrderKey key = slips.get(in.nextInt() - 1);
                out.append(book.move(key, in.nextInt()) ? "moved" : "taken");
            } else if (type == 3) {
                out.append(book.amountOf(new OrderKey(in.next(), in.nextInt())));
            } else {
                OrderKey key = slips.get(in.nextInt() - 1);
                out.append(key.day()).append(' ').append(book.amountOf(key));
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
