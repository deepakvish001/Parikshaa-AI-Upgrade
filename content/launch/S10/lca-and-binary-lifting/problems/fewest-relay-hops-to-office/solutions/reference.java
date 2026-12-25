import java.io.*;
import java.util.*;

public class Main {
    static int[] top;

    static int higher(int a, int b) {
        return top[b] < top[a] ? b : a;
    }

    // range[i] is the range of pole i. Each request is {u, v}. Return one number per request.
    static int[] fewestHops(int n, int[] parent, int[] range, int[][] requests) {
        int levels = 1;
        while ((1 << levels) <= n) levels++;
        int[][] up = new int[levels][n + 1];
        int[][] best = new int[levels][n + 1];
        int[][] hop = new int[levels][n + 1];
        int[] depth = new int[n + 1];
        top = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            up[0][i] = i == 1 ? 1 : parent[i];
            depth[i] = i == 1 ? 0 : depth[parent[i]] + 1;
            top[i] = Math.max(0, depth[i] - range[i]);
            best[0][i] = i;
        }
        for (int k = 1; k < levels; k++)
            for (int i = 1; i <= n; i++) {
                up[k][i] = up[k - 1][up[k - 1][i]];
                best[k][i] = higher(best[k - 1][i], best[k - 1][up[k - 1][i]]);
            }
        for (int i = 1; i <= n; i++) {
            int x = i, chosen = i;
            int count = Math.min(range[i], depth[i]) + 1;
            for (int k = 0; k < levels; k++)
                if ((count >> k & 1) == 1) {
                    chosen = higher(chosen, best[k][x]);
                    x = up[k][x];
                }
            hop[0][i] = chosen;
        }
        for (int k = 1; k < levels; k++)
            for (int i = 1; i <= n; i++) hop[k][i] = hop[k - 1][hop[k - 1][i]];
        int[] answers = new int[requests.length];
        for (int t = 0; t < requests.length; t++) {
            int u = requests[t][0], v = requests[t][1];
            int goal = depth[v];
            if (u == v) continue;
            if (top[u] <= goal) {
                answers[t] = 1;  // viz: direct
                continue;
            }
            int x = u, done = 0;
            for (int k = levels - 1; k >= 0; k--) {
                int y = hop[k][x];
                if (top[y] > goal) {
                    x = y; done += 1 << k;  // viz: jump
                }
            }
            answers[t] = top[hop[0][x]] <= goal ? done + 2 : -1;  // viz: finish
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        int[] range = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) range[i] = in.nextInt();
        int[][] requests = new int[q][2];
        for (int[] request : requests) {
            request[0] = in.nextInt();
            request[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int sends : fewestHops(n, parent, range, requests)) out.append(sends).append('\n');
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
