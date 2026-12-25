import java.io.*;
import java.util.*;

public class Main {
    // s[i - 1] and fibre[i - 1] belong to tower i. Return {tower, subscribers who lose service}.
    static long[] worstTower(int n, int[] s, String fibre, int[][] links) {
        int[] head = new int[n + 1];
        Arrays.fill(head, -1);
        int[] to = new int[2 * (links.length + n)];
        int[] after = new int[to.length];
        int edges = 0;
        for (int i = 0; i < links.length + n; i++) {
            int u, v;
            if (i < links.length) {
                u = links[i][0];
                v = links[i][1];
            } else {
                v = i - links.length + 1;
                if (fibre.charAt(v - 1) != '1') continue;
                u = 0;
            }
            to[edges] = v;
            after[edges] = head[u];
            head[u] = edges++;
            to[edges] = u;
            after[edges] = head[v];
            head[v] = edges++;
        }
        int[] disc = new int[n + 1], low = new int[n + 1], parent = new int[n + 1], stack = new int[n + 1];
        long[] below = new long[n + 1], loss = new long[n + 1];
        for (int i = 1; i <= n; i++) below[i] = loss[i] = s[i - 1];
        parent[0] = -1;
        int timer = 1, size = 1;
        disc[0] = low[0] = 1;
        while (size > 0) {
            int v = stack[size - 1];
            if (head[v] >= 0) {
                int w = to[head[v]];
                head[v] = after[head[v]];
                if (disc[w] == 0) {
                    disc[w] = low[w] = ++timer;
                    parent[w] = v;
                    stack[size++] = w;
                } else if (w != parent[v] && disc[w] < low[v]) {
                    low[v] = disc[w];
                }
            } else {
                size--;  // viz: done
                int p = parent[v];
                if (p >= 0) {
                    low[p] = Math.min(low[p], low[v]);
                    below[p] += below[v];
                    if (p > 0 && low[v] >= disc[p]) loss[p] += below[v];
                }
            }
        }
        int best = 1;
        for (int i = 2; i <= n; i++)
            if (loss[i] > loss[best]) best = i;
        return new long[] {best, loss[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        String fibre = in.next();
        int[][] links = new int[m][2];
        for (int[] link : links) {
            link[0] = in.nextInt();
            link[1] = in.nextInt();
        }
        long[] answer = worstTower(n, s, fibre, links);
        System.out.println(answer[0] + " " + answer[1]);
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
