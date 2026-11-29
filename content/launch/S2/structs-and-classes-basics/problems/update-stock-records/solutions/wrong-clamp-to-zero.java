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

    // Wrong: an update that would go below 0 sets qty to 0 instead of being ignored.
    // 5 with -7 gives 0 here, but the answer keeps 5.
    static void applyUpdate(Item[] stock, String code, int delta) {
        for (Item it : stock) {
            if (it.code.equals(code)) {
                it.qty = Math.max(0, it.qty + delta);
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
        for (Item it : stock) out.append(it.code).append(' ').append(it.qty).append('\n');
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
