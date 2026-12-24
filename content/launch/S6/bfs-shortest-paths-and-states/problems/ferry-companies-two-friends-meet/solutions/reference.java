import java.io.*;
import java.util.*;

public class Main {
    static int[] search(int start, int[][] adj) {
        int[] d = new int[adj.length], queue = new int[adj.length];
        Arrays.fill(d, -1);
        d[start] = 0;
        queue[0] = start;
        int tail = 1;
        for (int h = 0; h < tail; h++) {
            int u = queue[h];
            for (int v : adj[u])
                if (d[v] < 0) {
                    d[v] = d[u] + 1;  // viz: reach
                    queue[tail++] = v;
                }
        }
        return d;
    }

    // company i picks up at ups[i] and drops at downs[i]. Return {rides, island}, or an empty array.
    static int[] meetPoint(int n, int[][] ups, int[][] downs, int s, int t) {
        int m = ups.length;
        int[] size = new int[n + 1];
        for (int[] list : ups)
            for (int u : list) size[u]++;
        int[][] adj = new int[n + 1 + m][];
        for (int u = 0; u <= n; u++) adj[u] = new int[size[u]];
        for (int i = 0; i < m; i++) {
            for (int u : ups[i]) adj[u][--size[u]] = n + 1 + i;
            adj[n + 1 + i] = downs[i];
        }
        int[] a = search(s, adj), b = search(t, adj);
        int[] best = new int[0];
        for (int v = 1; v <= n; v++)
            if (a[v] >= 0 && b[v] >= 0) {
                int worst = Math.max(a[v], b[v]) / 2;
                if (best.length == 0 || worst < best[0]) best = new int[] {worst, v};
            }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), t = in.nextInt();
        int[][] ups = new int[m][], downs = new int[m][];
        for (int i = 0; i < m; i++) {
            int p = in.nextInt(), q = in.nextInt();
            ups[i] = new int[p];
            downs[i] = new int[q];
            for (int j = 0; j < p; j++) ups[i][j] = in.nextInt();
            for (int j = 0; j < q; j++) downs[i][j] = in.nextInt();
        }
        int[] answer = meetPoint(n, ups, downs, s, t);
        System.out.println(answer.length == 0 ? "-1" : answer[0] + " " + answer[1]);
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
