import java.io.*;
import java.util.*;

public class Main {
    // Wrong: never stops at a match. It keeps walking and overwrites pos every time,
    // so it returns the LAST coupon with that number, not the first.
    static int findTicket(long[] a, long x) {
        int pos = -1;
        for (int i = 0; i < a.length; i++) {
            if (a[i] == x) {
                pos = i + 1;
            }
        }
        return pos;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            out.append(findTicket(a, x)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
