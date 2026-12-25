import java.io.*;
import java.util.*;

public class Main {
    // Component number of every node; a component is numbered after all the ones it reaches.
    static int[] components(int nodes, int m, int[] tail, int[] head) {
        int[] start = new int[nodes + 1], to = new int[m], edge = new int[nodes];
        for (int e = 0; e < m; e++) start[tail[e] + 1]++;
        for (int u = 0; u < nodes; u++) start[u + 1] += start[u];
        for (int u = 0; u < nodes; u++) edge[u] = start[u];
        for (int e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
        for (int u = 0; u < nodes; u++) edge[u] = start[u];
        int[] seen = new int[nodes], low = new int[nodes], comp = new int[nodes], held = new int[nodes], work = new int[nodes];
        Arrays.fill(comp, -1);
        int timer = 0, parts = 0, kept = 0;
        for (int root = 0; root < nodes; root++) {
            if (seen[root] != 0) continue;
            int depth = 0;
            work[depth++] = root;
            while (depth > 0) {
                int u = work[depth - 1];
                if (seen[u] == 0) {
                    seen[u] = low[u] = ++timer;
                    held[kept++] = u;
                }
                if (edge[u] < start[u + 1]) {
                    int v = to[edge[u]++];
                    if (seen[v] == 0) work[depth++] = v;
                    else if (comp[v] < 0) low[u] = Math.min(low[u], seen[v]);
                    continue;
                }
                depth--;
                if (depth > 0) low[work[depth - 1]] = Math.min(low[work[depth - 1]], low[u]);
                if (low[u] == seen[u]) {
                    int w;
                    do {
                        w = held[--kept];
                        comp[w] = parts;
                    } while (w != u);
                    parts++;
                }
            }
        }
        return comp;
    }

    // notes and asks hold {a, p, b, r}: scene a in place p (0 indoor, 1 outdoor) and scene b in place r. Return a string of Y and N.
    static String whichWishesWork(int n, int[][] notes, int[][] asks) {
        int m = 2 * notes.length;
        int[] tail = new int[m], head = new int[m];
        int e = 0;
        for (int[] s : notes) {
            int p = 2 * s[0] - 2 + s[1], r = 2 * s[2] - 2 + s[3];
            tail[e] = p ^ 1;
            head[e++] = r;
            tail[e] = r ^ 1;
            head[e++] = p;
        }
        int[] comp = components(2 * n, m, tail, head);
        for (int i = 0; i < n; i++)
            if (comp[2 * i] == comp[2 * i + 1]) return "N".repeat(asks.length);
        int parts = 0;
        for (int c : comp) parts = Math.max(parts, c + 1);
        int words = (parts + 63) / 64;
        int[] first = new int[parts], next = new int[m];
        Arrays.fill(first, -1);
        for (e = 0; e < m; e++) {
            int c = comp[tail[e]];
            next[e] = first[c];
            first[c] = e;
        }
        long[][] reach = new long[parts][words];
        for (int c = 0; c < parts; c++) {
            reach[c][c / 64] |= 1L << (c % 64);
            for (e = first[c]; e >= 0; e = next[e]) {
                long[] other = reach[comp[head[e]]];
                for (int w = 0; w < words; w++) reach[c][w] |= other[w];
            }
        }
        StringBuilder answers = new StringBuilder();
        for (int[] s : asks) {
            int p = 2 * s[0] - 2 + s[1], r = 2 * s[2] - 2 + s[3];
            boolean clash = forces(reach, comp, p, p ^ 1) || forces(reach, comp, r, r ^ 1) || forces(reach, comp, p, r ^ 1);  // viz: ask
            answers.append(clash ? 'N' : 'Y');
        }
        return answers.toString();
    }

    static boolean forces(long[][] reach, int[] comp, int u, int v) {
        return (reach[comp[u]][comp[v] / 64] >>> (comp[v] % 64) & 1) != 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] rows = new int[m + q][4];
        for (int[] s : rows) {
            s[0] = in.nextInt();
            s[1] = in.next().equals("O") ? 1 : 0;
            s[2] = in.nextInt();
            s[3] = in.next().equals("O") ? 1 : 0;
        }
        System.out.println(whichWishesWork(n, Arrays.copyOfRange(rows, 0, m), Arrays.copyOfRange(rows, m, m + q)));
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
