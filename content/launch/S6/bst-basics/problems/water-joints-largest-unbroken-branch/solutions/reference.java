import java.io.*;
import java.util.*;

public class Main {
    // Return {size, top node}.
    static int[] tidyBranch(int n, int[] val, int[] left, int[] right) {
        int[] order = new int[n];
        order[0] = 1;
        int filled = 1;
        for (int i = 0; i < filled; i++) {
            int u = order[i];
            if (left[u] != 0) order[filled++] = left[u];
            if (right[u] != 0) order[filled++] = right[u];
        }
        boolean[] good = new boolean[n + 1];
        Arrays.fill(good, true);
        int[] sz = new int[n + 1], low = val.clone(), high = val.clone();
        int best = 0, top = 0;
        for (int i = n - 1; i >= 0; i--) {
            int u = order[i], l = left[u], r = right[u];
            if (l != 0) {
                good[u] = good[l] && high[l] < val[u];
                low[u] = Math.min(low[u], low[l]);
                high[u] = Math.max(high[u], high[l]);
            }
            if (r != 0) {
                good[u] = good[u] && good[r] && low[r] > val[u];
                low[u] = Math.min(low[u], low[r]);
                high[u] = Math.max(high[u], high[r]);
            }
            sz[u] = 1 + sz[l] + sz[r];
            if (good[u] && high[u] - low[u] + 1 == sz[u]) {  // viz: joint
                if (sz[u] > best || (sz[u] == best && u < top)) {
                    best = sz[u];
                    top = u;
                }
            }
        }
        return new int[] {best, top};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int[] answer = tidyBranch(n, val, left, right);
        System.out.println(answer[0] + " " + answer[1]);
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
