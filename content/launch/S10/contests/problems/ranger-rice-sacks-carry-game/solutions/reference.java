import java.io.*;
import java.util.*;

public class Main {
    // parent[i] for camps i = 2..n, sacks[i] for camps 1..n; event i is kind[i], who[i], x[i]. Return one letter per game.
    static String sackGame(int n, int[] parent, int[] sacks, int k, int[] kind, int[] who, int[] x) {
        int[] head = new int[n + 1], next = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            next[i] = head[parent[i]];
            head[parent[i]] = i;
        }
        int[] depth = new int[n + 1], enter = new int[n + 1], size = new int[n + 1], order = new int[n], todo = new int[n + 1];
        int top = 0, seen = 0;
        todo[top++] = 1;
        while (top > 0) {
            int u = todo[--top];
            enter[u] = seen;
            order[seen++] = u;
            for (int c = head[u]; c != 0; c = next[c]) {
                depth[c] = depth[u] + 1;
                todo[top++] = c;
            }
        }
        Arrays.fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
        int m = 2 * k;
        int[][] tree = new int[n + 1][m];
        int[] now = new int[n + 1];
        for (int u = 1; u <= n; u++) change(n, k, tree, now, depth, enter, u, sacks[u]);
        StringBuilder out = new StringBuilder();
        for (int e = 0; e < kind.length; e++) {
            int u = who[e];
            if (kind[e] == 1) {
                change(n, k, tree, now, depth, enter, u, x[e]);  // viz: put
            } else {
                int lane = depth[u] % m, value = 0;
                for (int i = enter[u] + size[u]; i > 0; i &= i - 1) value ^= tree[i][lane];
                for (int i = enter[u]; i > 0; i &= i - 1) value ^= tree[i][lane];
                out.append(value != 0 ? 'A' : 'B');  // viz: game
            }
        }
        return out.toString();
    }

    static void change(int n, int k, int[][] tree, int[] now, int[] depth, int[] enter, int u, int x) {
        int delta = now[u] ^ x, m = 2 * k;
        now[u] = x;
        if (delta == 0) return;
        for (int j = 0; j < k; j++) {
            int lane = Math.floorMod(depth[u] - 1 - j, m);
            for (int i = enter[u] + 1; i <= n; i += i & -i) tree[i][lane] ^= delta;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), k = in.nextInt();
        int[] parent = new int[n + 1], sacks = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) sacks[i] = in.nextInt();
        int[] kind = new int[q], who = new int[q], x = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.nextInt();
            who[i] = in.nextInt();
            if (kind[i] == 1) x[i] = in.nextInt();
        }
        System.out.println(sackGame(n, parent, sacks, k, kind, who, x));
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
