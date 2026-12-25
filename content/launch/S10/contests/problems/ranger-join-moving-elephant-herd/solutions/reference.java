import java.io.*;
import java.util.*;

public class Main {
    static int[] depth, head, up;

    static int dist(int u, int v) {
        int total = depth[u] + depth[v];
        while (head[u] != head[v]) {
            if (depth[head[u]] < depth[head[v]]) {
                int t = u;
                u = v;
                v = t;
            }
            u = up[head[u]];
        }
        return total - 2 * Math.min(depth[u], depth[v]);
    }

    // parent[i] is the camp that camp i is joined to, for i = 2..n. Each query is {a, b, c}.
    static int[] firstMeeting(int n, int[] parent, int[][] queries) {
        up = parent;
        depth = new int[n + 1];
        head = new int[n + 1];
        int[] size = new int[n + 1], heavy = new int[n + 1];
        for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
        for (int i = n; i >= 2; i--) {
            int p = parent[i];
            size[i]++;
            size[p] += size[i];
            if (heavy[p] == 0 || size[i] > size[heavy[p]]) heavy[p] = i;
        }
        head[1] = 1;
        for (int i = 2; i <= n; i++) head[i] = heavy[parent[i]] == i ? head[parent[i]] : i;
        int[] answers = new int[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int a = queries[j][0], b = queries[j][1], c = queries[j][2];
            int x = dist(a, c);
            int answer = dist(c, b) <= dist(a, b) ? (x + 1) / 2 : -1;
            answers[j] = answer;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int[] e : queries) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : firstMeeting(n, parent, queries)) out.append(answer).append('\n');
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
