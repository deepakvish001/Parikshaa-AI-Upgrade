import java.io.*;
import java.util.*;

public class Main {
    static int[][] up;
    static int[] depth;
    static long[] root;

    static long dist(int u, int v) {
        int a = u, b = v;
        if (depth[a] < depth[b]) {
            a = v;
            b = u;
        }
        for (int j = 0; j < 16; j++)
            if (((depth[a] - depth[b]) >> j & 1) == 1) a = up[j][a];
        if (a != b) {
            for (int j = 15; j >= 0; j--)
                if (up[j][a] != up[j][b]) {
                    a = up[j][a];
                    b = up[j][b];
                }
            a = up[0][a];
        }
        return root[u] + root[v] - 2 * root[a];
    }

    // parent[i] and weight[i] describe the cable of exchange i (i >= 2). Return {host, delay} per call.
    static long[][] relaySpots(int[] parent, int[] weight, int[][] calls) {
        int n = parent.length - 1;
        up = new int[16][n + 1];
        depth = new int[n + 1];
        root = new long[n + 1];
        Arrays.fill(up[0], 1);
        for (int i = 2; i <= n; i++) {
            up[0][i] = parent[i];
            root[i] = root[parent[i]] + weight[i];
            depth[i] = depth[parent[i]] + 1;
        }
        for (int j = 1; j < 16; j++)
            for (int v = 0; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
        long[][] answers = new long[calls.length][];
        for (int c = 0; c < calls.length; c++) {
            int[] users = calls[c];
            int a = users[0];
            long far = 0;
            for (int user : users) {
                long d = dist(users[0], user);  // viz: reach
                if (d > far) {
                    far = d;
                    a = user;
                }
            }
            int b = a;
            long total = 0;
            for (int user : users) {
                long d = dist(a, user);
                if (d > total) {
                    total = d;
                    b = user;
                }
            }
            if (root[a] < root[b]) {
                int t = a;
                a = b;
                b = t;
            }
            int x = a;
            for (int j = 15; j >= 0; j--)
                if (2 * (root[a] - root[up[j][x]]) <= total) x = up[j][x];
            int host = x;
            long delay = Math.max(root[a] - root[x], total - (root[a] - root[x]));
            int above = up[0][x];
            long other = Math.max(root[a] - root[above], total - (root[a] - root[above]));
            if (other <= delay) {
                host = above;
                delay = other;
            }
            answers[c] = new long[] {host, delay};
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        int[] weight = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            weight[i] = in.nextInt();
        }
        int q = in.nextInt();
        int[][] calls = new int[q][];
        for (int c = 0; c < q; c++) {
            calls[c] = new int[in.nextInt()];
            for (int i = 0; i < calls[c].length; i++) calls[c][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] answer : relaySpots(parent, weight, calls)) out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        System.out.print(out);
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
