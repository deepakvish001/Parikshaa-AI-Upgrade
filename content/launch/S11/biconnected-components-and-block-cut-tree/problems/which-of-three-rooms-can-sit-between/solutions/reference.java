import java.io.*;
import java.util.*;

public class Main {
    static int[][] jump;
    static int[] depth;

    // Return one string of three characters ('0' or '1') for every question {a, b, c}.
    static String[] middleRooms(int n, int[][] edges, int[][] queries) {
        int m = edges.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        int c = 0;
        for (int[] e : edges) {
            for (int s = 0; s < 2; s++) {
                to[c] = e[1 - s];
                nxt[c] = head[e[s]];
                head[e[s]] = c++;
            }
        }
        int[] disc = new int[n + 1], low = new int[n + 1], up = new int[n + 1], at = head.clone();
        int[] work = new int[n + 1], stk = new int[n + 1], heads = new int[n], start = new int[n + 1], members = new int[n];
        int wn = 1, sn = 0, blocks = 0, mn = 0, timer = 1;
        work[0] = 1;
        disc[1] = low[1] = 1;
        while (wn > 0) {
            int room = work[wn - 1];
            int e = at[room];
            if (e >= 0) {
                at[room] = nxt[e];
                int v = to[e];
                if (disc[v] == 0) {
                    disc[v] = low[v] = ++timer;
                    up[v] = room;
                    stk[sn++] = v;
                    work[wn++] = v;
                } else if (v != up[room]) {
                    low[room] = Math.min(low[room], disc[v]);
                }
                continue;
            }
            wn--;
            int p = up[room];
            if (p == 0) continue;
            low[p] = Math.min(low[p], low[room]);
            if (low[room] >= disc[p]) {
                heads[blocks] = p;
                start[blocks] = mn;
                do {
                    members[mn++] = stk[--sn];
                } while (members[mn - 1] != room);
                blocks++;
            }
        }
        start[blocks] = mn;
        int total = n + blocks + 1;
        jump = new int[16][total];
        depth = new int[total];
        for (int k = 0; k < 16; k++) jump[k][1] = 1;
        for (int k = blocks - 1; k >= 0; k--) {
            place(n + 1 + k, heads[k]);
            for (int i = start[k]; i < start[k + 1]; i++) place(members[i], n + 1 + k);
        }
        String[] answers = new String[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int[] t = queries[i];
            int ab = dist(t[0], t[1]), ac = dist(t[0], t[2]), bc = dist(t[1], t[2]);
            String text = "";
            for (int spare : new int[] {ab + ac - bc, ab + bc - ac, ac + bc - ab}) {  // viz: ask
                text += spare <= 2 ? '1' : '0';
            }
            answers[i] = text;
        }
        return answers;
    }

    static void place(int x, int p) {
        depth[x] = depth[p] + 1;
        jump[0][x] = p;
        for (int k = 1; k < 16; k++) jump[k][x] = jump[k - 1][jump[k - 1][x]];
    }

    static int dist(int x, int y) {
        int sum = depth[x] + depth[y];
        if (depth[x] < depth[y]) {
            int t = x;
            x = y;
            y = t;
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
        return sum - 2 * depth[x];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] edges = new int[m][];
        for (int i = 0; i < m; i++) edges[i] = new int[] {in.nextInt(), in.nextInt()};
        int[][] queries = new int[q][];
        for (int i = 0; i < q; i++) queries[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        System.out.println(String.join("\n", middleRooms(n, edges, queries)));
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
