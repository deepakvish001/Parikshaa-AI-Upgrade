import java.io.*;
import java.util.*;

class OrderException extends Exception {
    OrderException(String message) {
        super(message);
    }
}

class NoTrayException extends OrderException {
    NoTrayException(int tray) {
        super("NO TRAY " + tray);
    }
}

class BadQtyException extends OrderException {
    BadQtyException(int qty) {
        super("BAD QTY " + qty);
    }
}

class SoldOutException extends OrderException {
    SoldOutException(int tray, int missing) {
        super("tray " + tray + " by " + missing);
    }
}

public class Main {
    static int book(int[] stock, int[][] order, int[] back) throws OrderException {
        int done = 0;
        int total = 0;
        boolean ok = false;
        boolean shortage = false;
        try {
            for (int[] line : order) {
                int tray = line[0];
                int qty = line[1];
                if (tray < 1 || tray >= stock.length) throw new NoTrayException(tray);
                if (qty <= 0) throw new BadQtyException(qty);
                if (qty > stock[tray]) {
                    shortage = true;
                    throw new SoldOutException(tray, qty - stock[tray]);
                }
                stock[tray] -= qty;
                total += qty;
                done++;
            }
            ok = true;
            return total;
        } finally {
            if (shortage) {
                for (int i = 0; i < done; i++) stock[order[i][0]] += order[i][1];
                back[0] += total;
            }
        }
    }

    static String place(int[] stock, int[][] order) {
        int[] back = new int[1];
        try {
            return "PACKED " + book(stock, order, back);
        } catch (NoTrayException | BadQtyException e) {
            return "REFUSED " + e.getMessage() + ", back " + back[0];
        } catch (SoldOutException e) {
            return "SHORT " + e.getMessage() + ", back " + back[0];
        } catch (OrderException e) {
            return "REFUSED " + e.getMessage() + ", back " + back[0];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] stock = new int[n + 1];
        for (int i = 1; i <= n; i++) stock[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            int[][] order = new int[k][2];
            for (int i = 0; i < k; i++) {
                order[i][0] = in.nextInt();
                order[i][1] = in.nextInt();
            }
            out.append(place(stock, order)).append('\n');
        }
        for (int i = 1; i <= n; i++) out.append(stock[i]).append(i < n ? " " : "\n");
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
