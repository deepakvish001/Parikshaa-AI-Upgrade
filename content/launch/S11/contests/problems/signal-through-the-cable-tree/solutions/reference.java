import java.io.*;
import java.util.*;

public class Main {
    static long[] join(long[] a, long[] b) {
        return new long[] {a[0] + b[0], Math.min(a[1], a[0] + b[1]), Math.max(a[2], a[0] + b[2]),
            Math.max(Math.max(a[3], b[3]), a[2] - a[0] - b[1])};
    }
    static long[] leaf(long x) {
        return new long[] {x, Math.min(0, x), Math.max(0, x), Math.max(0, -x)};
    }
    static List<Integer> pieces(int P, int l, int r) {
        List<Integer> left = new ArrayList<>(), right = new ArrayList<>();
        for (l += P, r += P + 1; l < r; l >>= 1, r >>= 1) {
            if ((l & 1) == 1) left.add(l++);
            if ((r & 1) == 1) right.add(--r);
        }
        for (int j = right.size() - 1; j >= 0; j--) left.add(right.get(j));
        return left;
    }
    static long apply(long x, long[] t, long C) {
        if (x < 0 || x + t[1] < 0 || t[3] > C) return -1;
        return Math.min(x + t[0], C + t[0] - t[2]);  // viz: piece
    }

    // Each query is {1, i, w, 0} or {2, u, v, s}. Return the answers of type 2.
    static List<Long> sendSignals(int n, long C, int[] parent, long[] w, long[][] queries) {
        int[] depth = new int[n + 1], size = new int[n + 1], heavy = new int[n + 1], head = new int[n + 1], pos = new int[n + 1];
        for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
        Arrays.fill(size, 1);
        for (int i = n; i > 1; i--) {
            int p = parent[i];
            size[p] += size[i];
            if (heavy[p] == 0 || size[i] > size[heavy[p]]) heavy[p] = i;
        }
        int at = 0;
        for (int i = 1; i <= n; i++) {
            if (i != 1 && heavy[parent[i]] == i) continue;
            for (int v = i; v != 0; v = heavy[v]) {
                head[v] = i;
                pos[v] = at++;
            }
        }
        int P = 1;
        while (P < n) P *= 2;
        long[][] fwd = new long[2 * P][4], back = new long[2 * P][4];
        for (int i = 2; i <= n; i++) fwd[P + pos[i]] = back[P + pos[i]] = leaf(w[i]);
        for (int k = P - 1; k > 0; k--) {
            fwd[k] = join(fwd[2 * k], fwd[2 * k + 1]);
            back[k] = join(back[2 * k + 1], back[2 * k]);
        }
        List<Long> answers = new ArrayList<>();
        for (long[] query : queries) {
            if (query[0] == 1) {
                int k = P + pos[(int) query[1]];
                fwd[k] = back[k] = leaf(query[2]);
                for (k /= 2; k > 0; k /= 2) {
                    fwd[k] = join(fwd[2 * k], fwd[2 * k + 1]);
                    back[k] = join(back[2 * k + 1], back[2 * k]);
                }
                continue;
            }
            int u = (int) query[1], v = (int) query[2];
            long x = query[3];
            List<int[]> later = new ArrayList<>();
            while (head[u] != head[v]) {
                if (depth[head[u]] >= depth[head[v]]) {
                    List<Integer> ks = pieces(P, pos[head[u]], pos[u]);
                    for (int j = ks.size() - 1; j >= 0; j--) x = apply(x, back[ks.get(j)], C);
                    u = parent[head[u]];
                } else {
                    later.add(new int[] {pos[head[v]], pos[v]});
                    v = parent[head[v]];
                }
            }
            if (pos[u] > pos[v]) {
                List<Integer> ks = pieces(P, pos[v] + 1, pos[u]);
                for (int j = ks.size() - 1; j >= 0; j--) x = apply(x, back[ks.get(j)], C);
            } else if (pos[v] > pos[u]) {
                later.add(new int[] {pos[u] + 1, pos[v]});
            }
            for (int j = later.size() - 1; j >= 0; j--)
                for (int k : pieces(P, later.get(j)[0], later.get(j)[1])) x = apply(x, fwd[k], C);
            answers.add(x);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long C = in.nextLong();
        int[] parent = new int[n + 1];
        long[] w = new long[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) w[i] = in.nextLong();
        long[][] queries = new long[q][4];
        for (long[] query : queries) {
            for (int j = 0; j < 3; j++) query[j] = in.nextLong();
            if (query[0] == 2) query[3] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : sendSignals(n, C, parent, w, queries)) out.append(answer).append('\n');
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
