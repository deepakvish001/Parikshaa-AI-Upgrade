import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // links[i] is {u, v}. Return "TREE", "LOOP", "APART" or "BOTH".
    static String checkWiring(int n, int[][] links) {
        int[] parent = new int[n + 1];
        for (int i = 0; i <= n; i++) parent[i] = i;
        int groups = n;
        boolean loop = false;
        for (int[] link : links) {
            int a = find(parent, link[0]), b = find(parent, link[1]);
            if (a == b) {
                loop = true;
            } else {
                parent[a] = b;  // viz: join
                groups--;
            }
        }
        if (loop) return groups > 1 ? "BOTH" : "LOOP";
        return groups > 1 ? "APART" : "TREE";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] links = new int[m][2];
        for (int i = 0; i < m; i++) {
            links[i][0] = in.nextInt();
            links[i][1] = in.nextInt();
        }
        System.out.println(checkWiring(n, links));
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
