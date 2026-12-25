import java.io.*;
import java.util.*;

public class Main {
    static int[] meetingJunctions(int n, int q, int[] par, int[] w, int[] v, int[] u) {
        int[] sz = new int[n + 1], tin = new int[n + 1], slot = new int[n + 1], order = new int[n];
        Arrays.fill(sz, 1);
        for (int i = n; i > 1; i--) sz[par[i]] += sz[i];
        slot[1] = 1;
        order[0] = 1;
        for (int i = 2; i <= n; i++) {
            tin[i] = slot[par[i]];
            slot[par[i]] += sz[i];
            slot[i] = tin[i] + 1;
            order[tin[i]] = i;
        }
        long[] pref = new long[n + 1];
        for (int t = 0; t < n; t++) pref[t + 1] = pref[t] + w[order[t]];
        int levels = 1;
        while ((1 << levels) <= n) levels++;
        int[][] up = new int[levels][];
        up[0] = par;
        for (int j = 1; j < levels; j++) {
            up[j] = new int[n + 1];
            for (int i = 0; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
        }
        int[] answers = new int[q];
        for (int k = 0; k < q; k++) {
            int top = v[k], shut = u[k];
            long lost = shut > 0 ? pref[tin[shut] + sz[shut]] - pref[tin[shut]] : 0;
            long total = pref[tin[top] + sz[top]] - pref[tin[top]] - lost;
            if (total == 0) {
                answers[k] = top;
                continue;
            }
            long target = pref[tin[top]] + total / 2 + 1;
            if (shut > 0 && target > pref[tin[shut]]) target += lost;
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (pref[mid] < target) lo = mid + 1;
                else hi = mid;
            }
            int x = order[lo - 1];
            if (small(x, shut, lost, total, tin, sz, pref)) {
                for (int j = levels - 1; j >= 0; j--) {
                    int a = up[j][x];
                    if (a > 0 && small(a, shut, lost, total, tin, sz, pref)) x = a;
                }
                x = par[x];  // viz: climb
            }
            answers[k] = x;  // viz: done
        }
        return answers;
    }
    static boolean small(int a, int shut, long lost, long total, int[] tin, int[] sz, long[] pref) {
        long held = pref[tin[a] + sz[a]] - pref[tin[a]];
        if (shut > 0 && tin[a] <= tin[shut] && tin[shut] < tin[a] + sz[a]) held -= lost;
        return 2 * held <= total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] par = new int[n + 1], w = new int[n + 1], v = new int[q], u = new int[q];
        for (int i = 2; i <= n; i++) par[i] = in.nextInt();
        for (int i = 1; i <= n; i++) w[i] = in.nextInt();
        for (int k = 0; k < q; k++) {
            v[k] = in.nextInt();
            u[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : meetingJunctions(n, q, par, w, v, u)) out.append(x).append('\n');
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
