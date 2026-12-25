import java.io.*;
import java.util.*;

public class Main {
    static int[] sum, pre, suf, best;

    static void leaf(int node, int v) {
        sum[node] = v;
        pre[node] = suf[node] = best[node] = Math.max(v, 0);
    }

    static void join(int node) {
        int a = 2 * node, b = a + 1;
        sum[node] = sum[a] + sum[b];
        pre[node] = Math.max(pre[a], sum[a] + pre[b]);
        suf[node] = Math.max(suf[b], sum[b] + suf[a]);
        best[node] = Math.max(Math.max(best[a], best[b]), suf[a] + pre[b]);
    }

    // p[i] is the start bay of nozzle i+1. changes holds {i, y}. Return one K per change.
    static int[] longestRides(int m, int[] p, int[][] changes) {
        int size = 1;
        while (size < m) size *= 2;
        int[] cnt = new int[m], start = p.clone(), out = new int[changes.length];
        for (int bay : p) cnt[bay - 1]++;
        sum = new int[2 * size];
        pre = new int[2 * size];
        suf = new int[2 * size];
        best = new int[2 * size];
        for (int x = 0; x < m; x++) leaf(size + x, cnt[x] - 1);
        for (int node = size - 1; node > 0; node--) join(node);
        for (int c = 0; c < changes.length; c++) {
            int i = changes[c][0] - 1, y = changes[c][1];
            int[] where = {start[i] - 1, y - 1};
            for (int side = 0; side < 2; side++) {
                int x = where[side];
                cnt[x] += side == 0 ? -1 : 1;
                leaf(size + x, cnt[x] - 1);
                for (int node = (size + x) / 2; node > 0; node /= 2) {
                    join(node);  // viz: up
                }
            }
            start[i] = y;
            out[c] = Math.max(best[1], pre[1] + suf[1]);  // viz: ans
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), q = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        int[][] changes = new int[q][2];
        for (int[] c : changes) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int k : longestRides(m, p, changes)) out.append(k).append('\n');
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
