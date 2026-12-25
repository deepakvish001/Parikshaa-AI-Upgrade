import java.io.*;
import java.util.*;

public class Main {
    // paths[i] is {u, v, w}, one way from u to v. Return {entrance, cost}.
    static long[] bestGate(int n, int[][] paths) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] e : paths) {
            adj.get(e[0]).add(new int[] {e[1], e[2], 0});
            adj.get(e[1]).add(new int[] {e[0], e[2], 1});
        }
        int[] par = new int[n + 1], pw = new int[n + 1], up = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int x = order[i];
            for (int[] e : adj.get(x)) {
                int y = e[0];
                if (y == par[x]) continue;
                par[y] = x;
                pw[y] = e[1];
                up[y] = e[2];
                order[size++] = y;
            }
        }
        long[] total = new long[n + 1];
        int[] sub = new int[n + 1], first = new int[n + 1], second = new int[n + 1], down = new int[n + 1], side = new int[n + 1];
        for (int x = 2; x <= n; x++)
            if (up[x] == 1) {
                total[1] += pw[x];
                sub[x] = pw[x];
            }
        for (int i = n - 1; i > 0; i--) {
            int x = order[i], p = par[x];
            sub[x] = Math.max(sub[x], first[x]);
            if (sub[x] > first[p]) {
                second[p] = first[p];
                first[p] = sub[x];
            } else {
                second[p] = Math.max(second[p], sub[x]);
            }
        }
        for (int i = 1; i < n; i++) {
            int x = order[i], p = par[x];
            if (up[x] == 1) {
                total[x] = total[p] - pw[x];
                down[x] = down[p];
            } else {
                total[x] = total[p] + pw[x];
                down[x] = Math.max(down[p], pw[x]);
            }
            side[x] = Math.max(side[p], sub[x] == first[p] ? second[p] : first[p]);  // viz: move
        }
        int best = 0;
        long cost = 0;
        for (int x = 1; x <= n; x++) {
            long here = total[x] - Math.max(down[x], Math.max(side[x], first[x]));
            if (best == 0 || here < cost) {
                best = x;
                cost = here;
            }
        }
        return new long[] {best, cost};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] paths = new int[n - 1][3];
        for (int[] e : paths)
            for (int j = 0; j < 3; j++) e[j] = in.nextInt();
        long[] a = bestGate(n, paths);
        System.out.println(a[0] + " " + a[1]);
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
