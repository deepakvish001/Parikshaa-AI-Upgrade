import java.io.*;
import java.util.*;

public class Main {
    static final long BASE = 1 << 16, NONE = -(1L << 61);

    // Best doubled value * BASE + used farms when every pair pays the fee.
    // e, o: an even or odd number of children look for a partner here;
    // e2, o2: the same, and one grandchild will be the partner of this farm.
    static long solve(int n, int[] gain, int[] parent, int[] toll, long fee) {
        long[] e = new long[n + 1], o = new long[n + 1], e2 = new long[n + 1], o2 = new long[n + 1];
        Arrays.fill(o, NONE);
        Arrays.fill(e2, NONE);
        Arrays.fill(o2, NONE);
        for (int v = n; v > 1; v--) {
            long own = (2 * gain[v] - fee) * BASE + 1, road = 2 * toll[v] * BASE;
            long done = Math.max(e[v], Math.max(o[v], e2[v]) + own);
            long seek = e[v] + own - road;
            long child = Math.max(o[v], o2[v] + own) - road;
            int p = parent[v];
            long a = e[p], b = o[p], c = e2[p], d = o2[p];
            e[p] = Math.max(a + done, b + seek);
            o[p] = Math.max(NONE, Math.max(b + done, a + seek));
            e2[p] = Math.max(Math.max(NONE, c + done), Math.max(d + seek, a + child));
            o2[p] = Math.max(Math.max(NONE, d + done), Math.max(c + seek, b + child));
        }
        return Math.max(e[1], Math.max(o[1], e2[1]) + (2 * gain[1] - fee) * BASE + 1);
    }

    // Lists are 1-based. Return the largest total of exactly k pairs.
    static long bestPairs(int n, int k, int[] gain, int[] parent, int[] toll) {
        long lo = 0, hi = 0;
        for (int v = 1; v <= n; v++) {
            lo -= 2 * toll[v];
            hi = Math.max(hi, 2L * gain[v] + 1);
        }
        while (hi - lo > 1) {
            long fee = Math.floorDiv(lo + hi, 2L);
            long pairs = solve(n, gain, parent, toll, fee) % BASE / 2;  // viz: try
            if (pairs >= k) lo = fee;
            else hi = fee;
        }
        return (solve(n, gain, parent, toll, lo) / BASE + 2 * lo * k) / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] gain = new int[n + 1], parent = new int[n + 1], toll = new int[n + 1];
        for (int i = 1; i <= n; i++) gain[i] = in.nextInt();
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            toll[i] = in.nextInt();
        }
        System.out.println(bestPairs(n, k, gain, parent, toll));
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
