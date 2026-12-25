import java.io.*;
import java.util.*;

public class Main {
    // Write the record Sale (with a compact constructor) and the class Till.
    record Sale(String item, int qty, int price) {
        int amount() { return 0; }
        Sale withQty(int q) { return this; }
    }
    static class Till {
        void add(Sale s) {}
        long total() { return 0; }
        int distinct() { return 0; }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Till till = new Till();
        List<Sale> made = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int type = in.nextInt();
            if (type == 3) {
                out.append(made.get(in.nextInt() - 1)).append('\n');
                continue;
            }
            try {
                Sale s;
                if (type == 1) s = new Sale(in.next(), in.nextInt(), in.nextInt());
                else {
                    Sale old = made.get(in.nextInt() - 1);
                    s = old.withQty(in.nextInt());
                }
                made.add(s);
                till.add(s);
                out.append("ok ").append(till.total()).append(' ').append(till.distinct());
            } catch (IllegalArgumentException e) {
                out.append(e.getMessage());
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
