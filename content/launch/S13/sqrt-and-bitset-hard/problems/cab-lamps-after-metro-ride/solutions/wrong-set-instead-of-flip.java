import java.io.*;
import java.util.*;

public class Main {
    static void flip(long[] bits, int t) {
        bits[t >> 6] ^= 1L << (t & 63);
    }

    // types[i] and parents[i] belong to station i (index 0 is not used); an event is {1, x, t} or {2, u, v}.
    static List<Integer> lampsLit(int n, int[] types, int[] parents, int[][] events) {
        int gap = 200, words = (n >> 6) + 1;
        int[] child = new int[n + 1], sibling = new int[n + 1];
        for (int x = 2; x <= n; x++) {
            sibling[x] = child[parents[x]];
            child[parents[x]] = x;
        }
        int[] order = new int[n], todo = new int[n + 1], depth = new int[n + 1], into = new int[n + 1];
        int seen = 0, waiting = 0;
        todo[waiting++] = 1;
        while (waiting > 0) {
            int x = todo[--waiting];
            into[x] = seen;
            order[seen++] = x;
            for (int y = child[x]; y != 0; y = sibling[y]) {
                depth[y] = depth[x] + 1;
                todo[waiting++] = y;
            }
        }
        int[] size = new int[n + 1], tall = new int[n + 1], mark = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int x = order[i], up = parents[x];
            size[x]++;
            if (x == 1 || tall[x] == gap) {
                mark[x] = x;
                tall[x] = -1;
            }
            size[up] += size[x];
            tall[up] = Math.max(tall[up], tall[x] + 1);
        }
        long[][] row = new long[n + 1][];
        List<Integer> marked = new ArrayList<>();
        for (int x : order) {
            if (mark[x] == 0) {
                mark[x] = mark[parents[x]];
                continue;
            }
            marked.add(x);
            long[] bits = new long[words];
            int y = x;
            while (y != 0 && (y == x || mark[y] != y)) {
                flip(bits, types[y]);
                y = parents[y];
            }
            if (y != 0) {
                for (int i = 0; i < words; i++) bits[i] ^= row[y][i];
            }
            row[x] = bits;
        }
        List<Integer> answers = new ArrayList<>();
        long[] lamps = new long[words];
        for (int[] e : events) {
            int x = e[1], y = e[2];
            if (e[0] == 1) {
                for (int s : marked) {
                    if (into[s] >= into[x] && into[s] < into[x] + size[x]) {
                        row[s][types[x] >> 6] &= ~(1L << (types[x] & 63));
                        row[s][y >> 6] |= 1L << (y & 63);
                    }
                }
                types[x] = y;
                continue;
            }
            long[] first = row[mark[x]], second = row[mark[y]];
            for (int i = 0; i < words; i++) lamps[i] = first[i] ^ second[i];
            for (int end = 1; end <= 2; end++) {
                int s = e[end];
                while (s != mark[s]) {
                    flip(lamps, types[s]);
                    s = parents[s];  // viz: climb
                }
            }
            int u = x, v = y;
            while (mark[u] != mark[v]) {
                if (depth[mark[u]] >= depth[mark[v]]) u = parents[mark[u]];
                else v = parents[mark[v]];
            }
            while (u != v) {
                if (depth[u] >= depth[v]) u = parents[u];
                else v = parents[v];
            }
            flip(lamps, types[u]);
            int lit = 0;
            for (long w : lamps) lit += Long.bitCount(w);
            answers.add(lit);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] types = new int[n + 1], parents = new int[n + 1];
        for (int x = 1; x <= n; x++) types[x] = in.nextInt();
        for (int x = 2; x <= n; x++) parents[x] = in.nextInt();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int lit : lampsLit(n, types, parents, events)) out.append(lit).append('\n');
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
