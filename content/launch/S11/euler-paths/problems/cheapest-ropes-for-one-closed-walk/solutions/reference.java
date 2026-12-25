import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] parent, int a) {
        while (parent[a] != a) a = parent[a] = parent[parent[a]];
        return a;
    }

    // x: positions of the posts, increasing. ropes[i] = {u, v}, posts from 1. Return the cost.
    static long cheapestRopes(int[] x, int[][] ropes) {
        int n = x.length;
        int[] parent = new int[n], degree = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        for (int[] r : ropes) {
            degree[r[0] - 1]++;
            degree[r[1] - 1]++;
            int a = root(parent, r[0] - 1);
            parent[a] = root(parent, r[1] - 1);
        }
        long total = 0;
        int crossing = 0;
        for (int i = 0; i + 1 < n; i++) {
            crossing ^= degree[i] & 1;  // viz: gap
            if (crossing == 1) {
                total += x[i + 1] - x[i];
                int a = root(parent, i);
                parent[a] = root(parent, i + 1);
            }
        }
        java.util.List<int[]> links = new java.util.ArrayList<>();
        int last = -1;
        for (int i = 0; i < n; i++) {
            if (degree[i] == 0) continue;
            if (last >= 0) links.add(new int[] {x[i] - x[last], last, i});
            last = i;
        }
        links.sort((p, q) -> Integer.compare(p[0], q[0]));
        for (int[] link : links) {
            int ra = root(parent, link[1]), rb = root(parent, link[2]);
            if (ra != rb) {
                parent[ra] = rb;  // viz: link
                total += 2L * link[0];
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        int[][] ropes = new int[m][2];
        for (int[] r : ropes) { r[0] = in.nextInt(); r[1] = in.nextInt(); }
        System.out.println(cheapestRopes(x, ropes));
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
