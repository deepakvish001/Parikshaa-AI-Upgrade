import java.io.*;
import java.util.*;

public class Main {
    // Arrays use places 1..n. Return the number of downward paths with total k.
    static long countPaths(int[] val, int[] lc, int[] rc, long k) {
        java.util.HashMap<Long, Integer> seen = new java.util.HashMap<>();
        seen.put(0L, 1);
        long found = 0;
        int[] st = new int[3 * val.length + 3];
        long[] sums = new long[3 * val.length + 3];
        int top = 0;
        st[top++] = 1;
        while (top > 0) {
            int v = st[--top];
            long s = sums[top];
            if (v < 0) {
                seen.merge(s, -1, Integer::sum);
                continue;
            }
            s += val[v];
            found += seen.getOrDefault(s - k, 0);  // viz: visit
            seen.merge(s, 1, Integer::sum);
            st[top] = -v;
            sums[top++] = s;
            if (rc[v] != 0) {
                st[top] = rc[v];
                sums[top++] = s;
            }
            if (lc[v] != 0) {
                st[top] = lc[v];
                sums[top++] = s;
            }
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] val = new int[n + 1], lc = new int[n + 1], rc = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            lc[i] = in.nextInt();
            rc[i] = in.nextInt();
        }
        System.out.println(countPaths(val, lc, rc, k));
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
