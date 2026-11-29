import java.io.*;
import java.util.*;

public class Main {
    static class Item {
        String code;
        int qty;

        Item(String code, int qty) {
            this.code = code;
            this.qty = qty;
        }
    }

    // stock and main share the same Item objects, so the change is seen in main.
    // A change that would make qty negative is ignored.
    static void applyUpdate(Item[] stock, String code, int delta) {
        for (int i = 0; i < stock.length; i++) {
            if (stock[i].code.equals(code)) {
                int newQty = stock[i].qty + delta;
                if (newQty >= 0) {
                    stock[i].qty = newQty;  // viz: apply
                } else {
                    int kept = stock[i].qty;  // viz: skip
                }
                return;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        Item[] stock = new Item[n];
        for (int i = 0; i < n; i++) stock[i] = new Item(in.next(), in.nextInt());
        int m = in.nextInt();
        for (int k = 0; k < m; k++) {
            String code = in.next();
            int delta = in.nextInt();
            applyUpdate(stock, code, delta);
        }
        StringBuilder out = new StringBuilder();
        for (Item it : stock) {
            String line = it.code + " " + it.qty;
            out.append(line).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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
