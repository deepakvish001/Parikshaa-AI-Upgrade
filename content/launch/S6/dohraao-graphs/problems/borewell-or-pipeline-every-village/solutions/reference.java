import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    static long cheapestWater(int n, int[] wells, int[][] pipes) {
        int[][] links = new int[pipes.length + n][];
        for (int i = 0; i < pipes.length; i++) links[i] = new int[] {pipes[i][2], pipes[i][0], pipes[i][1]};
        for (int i = 0; i < n; i++) links[pipes.length + i] = new int[] {wells[i], 0, i + 1};
        Arrays.sort(links, (p, q) -> Integer.compare(p[0], q[0]));
        int[] parent = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        long total = 0;
        for (int[] e : links) {
            int a = findRoot(parent, e[1]), b = findRoot(parent, e[2]);
            if (a != b) {
                parent[a] = b;
                total += e[0];  // viz: take
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] wells = new int[n];
        for (int i = 0; i < n; i++) wells[i] = in.nextInt();
        int[][] pipes = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) pipes[i][j] = in.nextInt();
        System.out.println(cheapestWater(n, wells, pipes));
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
