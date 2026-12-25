import java.io.*;
import java.util.*;

public class Main {
    static long[] countTrios(int m, int[] a, int[] r) {
        int size = 1 << m;
        int[] inside = new int[size];
        for (int x : a) inside[x]++;
        for (int b = 0; b < m; b++)
            for (int v = 0; v < size; v++)
                if ((v >> b & 1) == 1) inside[v] += inside[v ^ (1 << b)];  // viz: add
        long[] signed = new long[size];
        for (int t = 0; t < size; t++) {
            long c = inside[(size - 1) ^ t];
            long ways = c * (c - 1) * (c - 2) / 6;
            signed[t] = Integer.bitCount(t) % 2 == 1 ? -ways : ways;
        }
        for (int b = 0; b < m; b++)
            for (int v = 0; v < size; v++)
                if ((v >> b & 1) == 1) signed[v] += signed[v ^ (1 << b)];
        long[] out = new long[r.length];
        for (int i = 0; i < r.length; i++) out[i] = signed[r[i]];
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], r = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) r[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long v : countTrios(m, a, r)) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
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
