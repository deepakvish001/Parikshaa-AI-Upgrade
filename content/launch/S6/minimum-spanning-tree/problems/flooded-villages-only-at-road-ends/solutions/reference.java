import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // flooded[i] for i = 1..n is 0 or 1; each road is {u, v, c}. Return the cost, or -1.
    static long floodPlan(int n, int[] flooded, int[][] roads) {
        if (n == 1) return 0;
        Arrays.sort(roads, (a, b) -> Integer.compare(a[2], b[2]));
        int dry = n;
        for (int i = 1; i <= n; i++) dry -= flooded[i];
        if (dry == 0) return n == 2 && roads.length > 0 ? roads[0][2] : -1;
        int[] parent = new int[n + 1], hang = new int[n + 1];
        for (int i = 1; i <= n; i++) parent[i] = i;
        long total = 0;
        int groups = dry;
        for (int[] r : roads) {
            int u = r[0], v = r[1];
            if (flooded[u] != flooded[v]) {  // viz: road
                int wet = flooded[u] == 1 ? u : v;
                if (hang[wet] == 0) hang[wet] = r[2];
            } else if (flooded[u] == 0) {
                int a = find(parent, u), b = find(parent, v);
                if (a != b) {
                    parent[a] = b;
                    total += r[2];
                    groups--;
                }
            }
        }
        if (groups > 1) return -1;
        for (int i = 1; i <= n; i++) {
            if (flooded[i] == 0) continue;
            if (hang[i] == 0) return -1;
            total += hang[i];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] flooded = new int[n + 1];
        for (int i = 1; i <= n; i++) flooded[i] = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        System.out.println(floodPlan(n, flooded, roads));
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
