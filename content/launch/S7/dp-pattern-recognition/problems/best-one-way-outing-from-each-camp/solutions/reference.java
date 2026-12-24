import java.io.*;
import java.util.*;

public class Main {
    // edges holds {a, b, w} with camps numbered from 0. Return n scores.
    static int[] bestOutings(int[] v, int[][] edges) {
        int n = v.length;
        int[] head = new int[n];
        Arrays.fill(head, -1);
        int[] next = new int[2 * n];
        int[] to = new int[2 * n];
        int[] len = new int[2 * n];
        int m = 0;
        for (int[] e : edges) {
            for (int side = 0; side < 2; side++) {
                to[m] = e[1 - side];
                len[m] = e[2];
                next[m] = head[e[side]];
                head[e[side]] = m++;
            }
        }
        int[] order = new int[n];
        int[] parent = new int[n];
        int[] cost = new int[n];
        parent[0] = -1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int u = order[i];
            for (int k = head[u]; k >= 0; k = next[k]) {
                int x = to[k];
                if (x != parent[u]) {
                    parent[x] = u;
                    cost[x] = len[k];
                    order[size++] = x;
                }
            }
        }
        int[] first = new int[n];
        int[] second = new int[n];
        int[] up = new int[n];
        for (int i = n - 1; i > 0; i--) {
            int u = order[i], p = parent[u];
            int gain = v[u] + first[u] - cost[u];  // viz: down
            if (gain > first[p]) {
                second[p] = first[p];
                first[p] = gain;
            } else if (gain > second[p]) {
                second[p] = gain;
            }
        }
        for (int i = 1; i < n; i++) {
            int u = order[i], p = parent[u];
            int mine = v[u] + first[u] - cost[u];
            int other = mine == first[p] ? second[p] : first[p];
            up[u] = Math.max(0, v[p] + Math.max(other, up[p]) - cost[u]);  // viz: up
        }
        int[] answer = new int[n];
        for (int u = 0; u < n; u++) answer[u] = v[u] + Math.max(first[u], up[u]);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        int[][] edges = new int[n - 1][3];
        for (int[] e : edges) {
            e[0] = in.nextInt() - 1;
            e[1] = in.nextInt() - 1;
            e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : bestOutings(v, edges)) {
            if (out.length() > 0) out.append(' ');
            out.append(x);
        }
        System.out.println(out);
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
