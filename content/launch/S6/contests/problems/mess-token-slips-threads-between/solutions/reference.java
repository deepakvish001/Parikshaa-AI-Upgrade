import java.io.*;
import java.util.*;

public class Main {
    // order is the tokens as they arrive. Return one answer per pair (a[j], b[j]).
    static int[] threadSteps(int n, int[] order, int[] a, int[] b) {
        int[] place = new int[1000001];
        java.util.Arrays.fill(place, -1);
        for (int i = 0; i < n; i++) place[order[i]] = i;
        int[] before = new int[n];
        int[] after = new int[n];
        java.util.Arrays.fill(after, -1);
        int last = -1;
        for (int token = 1; token <= 1000000; token++) {
            int i = place[token];
            if (i < 0) continue;
            before[i] = last;
            if (last >= 0) after[last] = i;
            last = i;
        }
        int[][] up = new int[16][n];
        for (int i = n - 1; i > 0; i--) {
            int low = before[i], high = after[i];
            up[0][i] = Math.max(low, high);
            if (low >= 0) after[low] = high;
            if (high >= 0) before[high] = low;
        }
        int[] depth = new int[n];
        for (int i = 1; i < n; i++) depth[i] = depth[up[0][i]] + 1;  // viz: pin
        for (int level = 1; level < 16; level++)
            for (int i = 0; i < n; i++) up[level][i] = up[level - 1][up[level - 1][i]];
        int[] result = new int[a.length];
        for (int j = 0; j < a.length; j++) {
            int u = place[a[j]], v = place[b[j]];
            int total = depth[u] + depth[v];
            if (depth[u] < depth[v]) {
                int t = u;
                u = v;
                v = t;
            }
            int gap = depth[u] - depth[v];
            for (int level = 0; level < 16; level++)
                if ((gap >> level & 1) != 0) u = up[level][u];
            if (u != v) {
                for (int level = 15; level >= 0; level--)
                    if (up[level][u] != up[level][v]) {
                        u = up[level][u];
                        v = up[level][v];
                    }
                u = up[0][u];
            }
            result[j] = total - 2 * depth[u];  // viz: ask
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] order = new int[n];
        for (int i = 0; i < n; i++) order[i] = in.nextInt();
        int[] a = new int[q];
        int[] b = new int[q];
        for (int j = 0; j < q; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int steps : threadSteps(n, order, a, b)) out.append(steps).append('\n');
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
