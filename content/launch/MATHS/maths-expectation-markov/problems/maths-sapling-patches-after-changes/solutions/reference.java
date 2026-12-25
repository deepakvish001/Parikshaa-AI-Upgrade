import java.io.*;
import java.util.*;

public class Main {
    // p holds n percents, changes holds {i, x} with i from 1. Return q + 1 numbers.
    static long[] patchForecast(int n, int[] p, int[][] changes) {
        long[] a = new long[n + 2];
        for (int i = 1; i <= n; i++) a[i] = p[i - 1];
        long total = 0;
        for (int i = 1; i <= n; i++) {
            total += a[i] * (100 - a[i - 1]);  // viz: build
        }
        long[] out = new long[changes.length + 1];
        out[0] = total;
        for (int k = 0; k < changes.length; k++) {
            int i = changes[k][0], x = changes[k][1];
            long before = a[i] * (100 - a[i - 1]) + (i < n ? a[i + 1] * (100 - a[i]) : 0);
            a[i] = x;
            long after = a[i] * (100 - a[i - 1]) + (i < n ? a[i + 1] * (100 - a[i]) : 0);
            total += after - before;
            out[k + 1] = total;  // viz: change
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int[][] changes = new int[q][2];
        for (int k = 0; k < q; k++) {
            changes[k][0] = in.nextInt();
            changes[k][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : patchForecast(n, p, changes)) sb.append(sb.length() > 0 ? " " : "").append(v);
        System.out.println(sb);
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
