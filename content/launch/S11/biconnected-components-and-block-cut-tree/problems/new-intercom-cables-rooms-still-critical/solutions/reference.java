import java.io.*;
import java.util.*;

public class Main {
    static int[] link;

    static int find(int x) {
        while (link[x] != x) {
            link[x] = link[link[x]];
            x = link[x];
        }
        return x;
    }

    // cables form a tree. Return the number of critical rooms after each added cable.
    static int[] criticalRooms(int n, int[][] cables, int[][] added) {
        int[] first = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n];
        java.util.Arrays.fill(first, -1);
        int[] groups = new int[n + 1];
        int c = 0;
        for (int[] e : cables)
            for (int s = 0; s < 2; s++) {
                to[c] = e[1 - s];
                nxt[c] = first[e[s]];
                first[e[s]] = c++;
                groups[e[s]]++;
            }
        int[][] jump = new int[16][n + 1];
        int[] depth = new int[n + 1], order = new int[n], top = new int[n + 1];
        for (int k = 0; k < 16; k++) jump[k][1] = 1;
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int x = order[i];
            for (int e = first[x]; e >= 0; e = nxt[e]) {
                int y = to[e];
                if (y == jump[0][x]) continue;
                depth[y] = depth[x] + 1;
                jump[0][y] = x;
                top[y] = x;
                for (int k = 1; k < 16; k++) jump[k][y] = jump[k - 1][jump[k - 1][y]];
                order[size++] = y;
            }
        }
        int critical = 0;
        link = new int[n + 1];
        for (int x = 1; x <= n; x++) {
            link[x] = x;
            if (groups[x] > 1) critical++;
        }
        int[] answers = new int[added.length];
        for (int j = 0; j < added.length; j++) {
            int u = added[j][0], v = added[j][1];
            int x = u, y = v;
            if (depth[x] < depth[y]) {
                x = v;
                y = u;
            }
            int gap = depth[x] - depth[y];
            for (int k = 0; k < 16; k++)
                if ((gap >> k & 1) == 1) x = jump[k][x];
            if (x != y) {
                for (int k = 15; k >= 0; k--)
                    if (jump[k][x] != jump[k][y]) {
                        x = jump[k][x];
                        y = jump[k][y];
                    }
                x = jump[0][x];
            }
            int meet = x;
            for (int end : added[j]) {
                if (end == meet) continue;
                int group = find(end);
                while (depth[top[group]] > depth[meet]) {
                    int room = top[group], above = find(room);
                    link[group] = above;  // viz: merge
                    group = above;
                    if (--groups[room] == 1) critical--;
                }
            }
            if (u != meet && v != meet) {
                int a = find(u), b = find(v);
                if (a != b) {
                    if (depth[top[a]] < depth[top[b]]) {
                        int t = a;
                        a = b;
                        b = t;
                    }
                    link[a] = b;
                    if (--groups[meet] == 1) critical--;
                }
            }
            answers[j] = critical;  // viz: tell
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] cables = new int[n - 1][], added = new int[q][];
        for (int i = 0; i < n - 1; i++) cables[i] = new int[] {in.nextInt(), in.nextInt()};
        for (int i = 0; i < q; i++) added[i] = new int[] {in.nextInt(), in.nextInt()};
        StringBuilder out = new StringBuilder();
        for (int a : criticalRooms(n, cables, added)) out.append(a).append('\n');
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
