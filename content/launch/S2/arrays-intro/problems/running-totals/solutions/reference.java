import java.io.*;
import java.util.*;

public class Main {
    // r[i] = a[0] + ... + a[i]. Keep one running total and add one day at a time.
    // The total can pass 2^31 - 1, so it is a long.
    static long[] runningTotals(int[] a) {
        int n = a.length;
        long[] r = new long[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += a[i];
            r[i] = total;  // viz: add
        }
        return r;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] r = runningTotals(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(r[i]);
        }
        out.append('\n');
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
