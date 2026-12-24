import java.io.*;
import java.util.*;

public class Main {
    static long bestRepairs(int n, int[][] bridges) {
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], cost = new int[2 * n];
        int used = 1;
        for (int[] b : bridges) {
            for (int side = 0; side < 2; side++) {
                int from = b[side];
                to[used] = b[1 - side];
                cost[used] = b[2];
                next[used] = head[from];
                head[from] = used++;
            }
        }
        int[] order = new int[n], parent = new int[n + 1];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < n; i++) {
            int u = order[i];
            for (int e = head[u]; e != 0; e = next[e])
                if (to[e] != parent[u]) {
                    parent[to[e]] = u;
                    order[size++] = to[e];
                }
        }
        long[] spare = new long[n + 1], best = new long[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int u = order[i];
            long gain = 0;
            for (int e = head[u]; e != 0; e = next[e]) {
                int v = to[e];
                if (v != parent[u]) {
                    spare[u] += best[v];
                    gain = Math.max(gain, spare[v] + cost[e] - best[v]);
                }
            }
            best[u] = spare[u] + gain;  // viz: island
        }
        return best[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] bridges = new int[n - 1][3];
        for (int[] b : bridges)
            for (int k = 0; k < 3; k++) b[k] = in.nextInt();
        System.out.println(bestRepairs(n, bridges));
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
