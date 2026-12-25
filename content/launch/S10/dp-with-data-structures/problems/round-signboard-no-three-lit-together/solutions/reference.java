import java.io.*;
import java.util.*;

public class Main {
    static final long LOW = -(1L << 60);
    static long[][] tree;
    static void setLeaf(int node, long x) {
        tree[node] = new long[] {0, x, LOW, 0, LOW, x, 0, LOW, LOW};
    }
    static void join(int node) {
        long[] s = tree[2 * node], t = tree[2 * node + 1], r = tree[node];
        for (int i = 0; i < 9; i += 3)
            for (int j = 0; j < 3; j++)
                r[i + j] = Math.max(s[i] + t[j], Math.max(s[i + 1] + t[3 + j], s[i + 2] + t[6 + j]));
    }
    // a is 0-based; change j sets panel p[j] (1-based) to w[j]. Return the answers.
    static long[] bestEarnings(int n, int[] a, int[] p, int[] w) {
        int size = 1;
        while (size < n) size *= 2;
        tree = new long[2 * size][];
        for (int node = 0; node < 2 * size; node++)
            tree[node] = new long[] {0, LOW, LOW, LOW, 0, LOW, LOW, LOW, 0};
        for (int i = 0; i < n; i++) setLeaf(size + i, a[i]);
        for (int node = size - 1; node > 0; node--) join(node);
        long[] answers = new long[p.length];
        for (int j = 0; j < p.length; j++) {
            int node = size + p[j] - 1;
            setLeaf(node, w[j]);  // viz: set
            for (node >>= 1; node > 0; node >>= 1) join(node);
            answers[j] = Math.max(tree[1][0], Math.max(tree[1][4], tree[1][8]));  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] p = new int[q];
        int[] w = new int[q];
        for (int j = 0; j < q; j++) {
            p[j] = in.nextInt();
            w[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : bestEarnings(n, a, p, w)) out.append(x).append('\n');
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
