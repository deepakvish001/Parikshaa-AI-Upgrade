import java.io.*;
import java.util.*;

public class Main {
    // open, pay, close and bal return the balance to print, or a negative code:
    // -1 UNKNOWN, -2 EXISTS, -3 LOW. open returns 0 when it works.
    static class WalletBook {
        // add the data you need

        long open(int id, long x) {
            // TODO: your code here
            return 0;
        }

        long pay(int id, long x) {
            // TODO: your code here
            return 0;
        }

        long close(int id) {
            // TODO: your code here
            return 0;
        }

        long bal(int id) {
            // TODO: your code here
            return 0;
        }

        // returns the number of open wallets
        long bonus(long v) {
            // TODO: your code here
            return 0;
        }

        // returns {wallets raised, money added}
        long[] floor(long f) {
            // TODO: your code here
            return new long[] {0, 0};
        }

        long total() {
            // TODO: your code here
            return 0;
        }
    }

    static String show(long r) {
        if (r == -1) return "UNKNOWN";
        if (r == -2) return "EXISTS";
        if (r == -3) return "LOW";
        return String.valueOf(r);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        WalletBook book = new WalletBook();
        for (int id = 1; id <= n; id++) book.open(id, in.nextLong()); // already open
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("TOTAL")) {
                out.append(book.total()).append('\n');
                continue;
            }
            long a = in.nextLong();
            if (op.equals("BONUS")) {
                out.append(book.bonus(a));
            } else if (op.equals("FLOOR")) {
                long[] r = book.floor(a);
                out.append(r[0]).append(' ').append(r[1]);
            } else if (op.equals("OPEN")) {
                long r = book.open((int) a, in.nextLong());
                out.append(r == 0 ? "OK" : show(r));
            } else if (op.equals("PAY")) {
                out.append(show(book.pay((int) a, in.nextLong())));
            } else if (op.equals("CLOSE")) {
                out.append(show(book.close((int) a)));
            } else {
                out.append(show(book.bal((int) a)));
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
