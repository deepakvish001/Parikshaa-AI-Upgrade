import java.io.*;
import java.util.*;

public class Main {

    static int[] depth, dist;
    static int[][] jump;

    static int meet(int x, int y) {
        if (depth[x] < depth[y]) {
            int z = x;
            x = y;
            y = z;
        }
        int gap = depth[x] - depth[y];
        for (int k = 0; k < 15; k++)
            if ((gap >> k & 1) == 1) x = jump[k][x];
        if (x == y) return x;
        for (int k = 14; k >= 0; k--)
            if (jump[k][x] != jump[k][y]) {
                x = jump[k][x];
                y = jump[k][y];
            }
        return jump[0][x];
    }

    static int metres(int x, int y) {
        return dist[x] + dist[y] - 2 * dist[meet(x, y)];
    }

    static int[] sharedTrench(int n, int[] u, int[] v, int[] w, int[] s, int[] a, int[] b) {
        // TODO: your code here
        return new int[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
