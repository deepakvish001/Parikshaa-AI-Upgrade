import java.io.*;
import java.util.*;

public class Main {
    static int[] depth;
    static int[][] up;

    static int meet(int a, int b) {
        if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
        for (int k = 0; k < 17; k++)
            if (((depth[a] - depth[b]) >> k & 1) != 0) a = up[k][a];
        if (a == b) return a;
        for (int k = 16; k >= 0; k--)
            if (up[k][a] != up[k][b]) { a = up[k][a]; b = up[k][b]; }
        return up[0][a];
    }

    // parent[i], length[i] describe the line above pole i (i = 2..n). Return the sum.
    static long commonCableSum(int n, int[] parent, int[] length, int[] route) {
        depth = new int[n + 1];
        long[] far = new long[n + 1];
        up = new int[17][n + 1];
        Arrays.fill(up[0], 1);
        for (int i = 2; i <= n; i++) {
            depth[i] = depth[parent[i]] + 1;
            far[i] = far[parent[i]] + length[i];
            up[0][i] = parent[i];
        }
        for (int k = 1; k < 17; k++)
            for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
        long total = 0, running = 0;
        for (int x : route) total += far[x];
        long[] values = new long[route.length];
        long[] widths = new long[route.length];
        int size = 0;
        for (int j = 1; j < route.length; j++) {
            long value = far[meet(route[j - 1], route[j])], width = 1;
            while (size > 0 && values[size - 1] >= value) {
                size--;
                running -= values[size] * widths[size];
                width += widths[size];
            }
            values[size] = value;
            widths[size++] = width;
            running += value * width;
            total += running;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] parent = new int[n + 1], length = new int[n + 1], route = new int[m];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) length[i] = in.nextInt();
        for (int j = 0; j < m; j++) route[j] = in.nextInt();
        System.out.println(commonCableSum(n, parent, length, route));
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
