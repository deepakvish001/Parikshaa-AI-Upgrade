import java.io.*;
import java.util.*;

public class Main {
    // tunnels[d - 1] = {u, v} of day d, miners[j] = {a, b}. Return the answers.
    static int[] lampDays(int n, int[][] tunnels, int[][] miners) {
        int m = tunnels.length, q = miners.length;
        int[] lo = new int[q], hi = new int[q];  // day m + 1 means never
        Arrays.fill(lo, 1);
        Arrays.fill(hi, m + 1);
        int[] up = new int[n + 1], side = new int[n + 1], many = new int[n + 1];
        boolean[] odd = new boolean[n + 1];
        int[] head = new int[m + 1], link = new int[q];
        while (true) {
            Arrays.fill(head, -1);
            boolean busy = false;
            for (int j = 0; j < q; j++) {
                if (lo[j] < hi[j]) {
                    int mid = (lo[j] + hi[j]) / 2;
                    link[j] = head[mid];
                    head[mid] = j;
                    busy = true;
                }
            }
            if (!busy) break;
            for (int i = 0; i <= n; i++) {
                up[i] = i;
                side[i] = 0;
                many[i] = 1;
                odd[i] = false;
            }
            for (int day = 1; day <= m; day++) {
                int u = tunnels[day - 1][0], v = tunnels[day - 1][1], p = 1;
                for (; up[u] != u; u = up[u]) p ^= side[u];
                for (; up[v] != v; v = up[v]) p ^= side[v];
                if (u == v) {
                    if (p == 1) odd[u] = true;
                } else {
                    if (many[u] > many[v]) {
                        int t = u;
                        u = v;
                        v = t;
                    }
                    up[u] = v;
                    side[u] = p;
                    many[v] += many[u];
                    if (odd[u]) odd[v] = true;
                }
                for (int j = head[day]; j >= 0; j = link[j]) {
                    int a = miners[j][0], b = miners[j][1];
                    p = 0;
                    for (; up[a] != a; a = up[a]) p ^= side[a];
                    for (; up[b] != b; b = up[b]) p ^= side[b];
                    boolean good = a == b && (p == 1 || odd[a]);  // viz: check
                    if (good) hi[j] = day;
                    else lo[j] = day + 1;
                }
            }
        }
        for (int j = 0; j < q; j++) if (lo[j] > m) lo[j] = -1;
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] tunnels = new int[m][2], miners = new int[q][2];
        for (int[] t : tunnels) for (int i = 0; i < 2; i++) t[i] = in.nextInt();
        for (int[] x : miners) for (int i = 0; i < 2; i++) x[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int a : lampDays(n, tunnels, miners)) out.append(a).append('\n');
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
