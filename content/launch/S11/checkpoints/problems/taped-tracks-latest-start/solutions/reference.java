import java.io.*;
import java.util.*;

public class Main {
    // p, w, d are indexed by place 2..n. Return the latest start, or -1.
    static long latestStart(int n, int[] p, int[] w, long[] d) {
        ArrayList<ArrayList<long[]>> kids = new ArrayList<>();
        for (int i = 0; i <= n; i++) kids.add(new ArrayList<>());
        long[] tour = new long[n + 1], latest = new long[n + 1];
        for (int v = n; v >= 1; v--) {
            long limit = v > 1 ? d[v] : 1000000000000000000L, used = 0;
            kids.get(v).sort((a, b) -> Long.compare(a[0], b[0]));
            for (long[] kid : kids.get(v)) {
                int c = (int) kid[1];
                limit = Math.min(limit, latest[c] - w[c] - used);
                used += tour[c] + 2L * w[c];
            }
            latest[v] = limit; tour[v] = used;  // viz: place
            if (v > 1) kids.get(p[v]).add(new long[] {limit + w[v] + used, v});
        }
        return Math.max(latest[1], -1L);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1], w = new int[n + 1];
        long[] d = new long[n + 1];
        for (int i = 2; i <= n; i++) {
            p[i] = in.nextInt();
            w[i] = in.nextInt();
            d[i] = in.nextLong();
        }
        System.out.println(latestStart(n, p, w, d));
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
