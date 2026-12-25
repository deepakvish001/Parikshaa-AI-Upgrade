import java.io.*;
import java.util.*;

public class Main {
    static long mix(long x) {
        x += 0x9E3779B97F4A7C15L;
        x = (x ^ (x >>> 30)) * 0xBF58476D1CE4E5B9L;
        x = (x ^ (x >>> 27)) * 0x94D049BB133111EBL;
        return x ^ (x >>> 31);
    }

    static final Comparator<long[]> BY_CODE = (a, b) -> Long.compare(a[0], b[0]);

    static long countChoices(int n, int[][] tracks) {
        int[] degree = new int[n + 1];
        for (int[] t : tracks) {
            degree[t[0]]++;
            degree[t[1]]++;
        }
        int[][] adj = new int[n + 1][];
        for (int v = 1; v <= n; v++) adj[v] = new int[degree[v]];
        for (int[] t : tracks) {
            adj[t[0]][--degree[t[0]]] = t[1];
            adj[t[1]][--degree[t[1]]] = t[0];
        }
        int[] above = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int i = 0, tail = 1; i < tail; i++) {
            int v = order[i];
            for (int u : adj[v])
                if (u != above[v]) {
                    above[u] = v;
                    order[tail++] = u;
                }
        }
        long[] down = new long[n + 1], up = new long[n + 1], downPlaces = new long[n + 1], upPlaces = new long[n + 1];
        long[][] depots = new long[n][];
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i], m = 0;
            long code = 1, places = 1;
            long[][] around = new long[adj[v].length][];
            for (int c : adj[v])
                if (c != above[v]) {
                    code += mix(down[c]);
                    around[m++] = new long[] {down[c], downPlaces[c]};
                }
            Arrays.sort(around, 0, m, BY_CODE);
            for (int j = 0; j < m; j++)
                if (j == 0 || around[j][0] != around[j - 1][0]) places += around[j][1];
            down[v] = code;
            downPlaces[v] = places;
        }
        for (int i = 0; i < n; i++) {
            int v = order[i], m = 0;
            long[][] around = new long[adj[v].length][];
            for (int c : adj[v])
                if (c != above[v]) around[m++] = new long[] {down[c], downPlaces[c]};
            if (v != 1) around[m++] = new long[] {up[v], upPlaces[v]};
            Arrays.sort(around, 0, m, BY_CODE);
            long whole = 1, total = 0;
            for (int j = 0; j < m; j++) {
                whole += mix(around[j][0]);
                if (j == 0 || around[j][0] != around[j - 1][0]) total += around[j][1];
            }
            depots[i] = new long[] {whole, total};
            for (int c : adj[v])
                if (c != above[v]) {
                    int low = 0, high = m;
                    while (low < high) {
                        int mid = (low + high) / 2;
                        if (around[mid][0] < down[c]) low = mid + 1;
                        else high = mid;
                    }
                    boolean alone = low + 1 == m || around[low + 1][0] != down[c];
                    up[c] = whole - mix(down[c]);
                    upPlaces[c] = 1 + total - (alone ? downPlaces[c] : 0);  // viz: turn
                }
        }
        Arrays.sort(depots, BY_CODE);
        long ways = 0;
        for (int j = 0; j < n; j++)
            if (j == 0 || depots[j][0] != depots[j - 1][0]) ways += depots[j][1];
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] tracks = new int[n - 1][2];
        for (int[] t : tracks) {
            t[0] = in.nextInt();
            t[1] = in.nextInt();
        }
        System.out.println(countChoices(n, tracks));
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
