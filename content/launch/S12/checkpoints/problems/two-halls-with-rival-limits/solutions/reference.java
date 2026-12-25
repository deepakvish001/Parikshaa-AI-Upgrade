import java.io.*;
import java.util.*;

public class Main {
    // Return a string of n letters 'A' / 'B'.
    static String splitHalls(int n, int[] a, int[] b, int[][] edges) {
        int[] deg = new int[n];
        for (int[] e : edges) {
            deg[e[0] - 1]++;
            deg[e[1] - 1]++;
        }
        int[][] adj = new int[n][];
        for (int i = 0; i < n; i++) adj[i] = new int[deg[i]];
        int[] fill = new int[n];
        for (int[] e : edges) {
            int u = e[0] - 1, v = e[1] - 1;
            adj[u][fill[u]++] = v;
            adj[v][fill[v]++] = u;
        }
        char[] hall = new char[n];
        java.util.Arrays.fill(hall, 'A');
        int[] same = deg.clone();
        java.util.ArrayDeque<Integer> waiting = new java.util.ArrayDeque<>();
        for (int i = 0; i < n; i++) if (same[i] > a[i]) waiting.add(i);
        while (!waiting.isEmpty()) {
            int v = waiting.poll();  // viz: take
            char old = hall[v];
            if (same[v] <= (old == 'A' ? a[v] : b[v])) continue;
            hall[v] = old == 'A' ? 'B' : 'A';
            same[v] = deg[v] - same[v];
            for (int u : adj[v]) {
                if (hall[u] == old) {
                    same[u]--;
                } else {
                    same[u]++;
                    if (same[u] > (hall[u] == 'A' ? a[u] : b[u])) waiting.add(u);
                }
            }
        }
        return new String(hall);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        int[][] edges = new int[m][2];
        for (int i = 0; i < m; i++) {
            edges[i][0] = in.nextInt();
            edges[i][1] = in.nextInt();
        }
        System.out.println(splitHalls(n, a, b, edges));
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
