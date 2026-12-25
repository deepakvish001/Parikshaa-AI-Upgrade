import java.io.*;
import java.util.*;

public class Main {
    static int fastestCart(int n, int[] bay, int[][] edges, int[] patrol) {
        int L = patrol.length;
        java.util.List<java.util.List<Integer>> near = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new java.util.ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        for (int u = 1; u <= n; u++)
            if (bay[u - 1] == 1) near.get(u).add(u);
        if (patrol[0] == 1) return -1;
        if (n == 1) return 0;
        boolean[] seen = new boolean[(n + 1) * L];
        seen[L] = true;
        int[][] queue = new int[(n + 1) * L + 1][];
        queue[0] = new int[] {1, 0};
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int u = queue[head][0], t = queue[head][1];
            int now = patrol[t % L];  // viz: pop
            int then = patrol[(t + 1) % L];
            for (int v : near.get(u)) {
                if (v == then || (v != u && now == v && then == u)) continue;
                int state = v * L + (t + 1) % L;
                if (!seen[state]) {
                    if (v == n) return t + 1;  // viz: done
                    seen[state] = true;
                    queue[tail++] = new int[] {v, t + 1};
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), L = in.nextInt();
        int[] bay = new int[n], patrol = new int[L];
        for (int i = 0; i < n; i++) bay[i] = in.nextInt();
        int[][] edges = new int[m][2];
        for (int i = 0; i < m; i++) {
            edges[i][0] = in.nextInt();
            edges[i][1] = in.nextInt();
        }
        for (int i = 0; i < L; i++) patrol[i] = in.nextInt();
        System.out.println(fastestCart(n, bay, edges, patrol));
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
