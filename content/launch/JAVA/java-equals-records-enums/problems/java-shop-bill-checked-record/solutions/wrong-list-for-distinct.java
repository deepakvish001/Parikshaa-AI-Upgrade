import java.io.*;
import java.util.*;

public class Main {
    record Sale(String item, int qty, int price) {
        Sale {
            for (int i = 0; i < item.length(); i++)
                if (!Character.isLetter(item.charAt(i))) throw new IllegalArgumentException("bad item");
            if (qty < 1 || qty > 100) throw new IllegalArgumentException("bad qty");
            if (price < 1 || price > 100000) throw new IllegalArgumentException("bad price");
            item = item.toLowerCase();
        }

        int amount() {
            return qty * price;
        }

        Sale withQty(int q) {
            return new Sale(item, q, price);
        }
    }

    static class Till {
        private final List<Sale> seen = new ArrayList<>();
        private long total;

        void add(Sale s) {
            total += s.amount();
            if (!seen.contains(s)) seen.add(s);
        }

        long total() {
            return total;
        }

        int distinct() {
            return seen.size();
        }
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
