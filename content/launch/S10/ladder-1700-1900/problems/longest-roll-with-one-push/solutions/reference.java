import java.io.*;
import java.util.*;

public class Main {
    // tree[node] = {length, free prefix, prefix, free suffix, suffix, best}
    static void join(int[] c, int[] a, int[] b) {
        int p0 = a[1] == a[0] ? a[0] + b[1] : a[1];
        int s0 = b[3] == b[0] ? b[0] + a[3] : b[3];
        int p1 = a[1] == a[0] ? a[0] + b[2] : (a[2] == a[0] ? a[0] + b[1] : a[2]);
        int s1 = b[3] == b[0] ? b[0] + a[4] : (b[4] == b[0] ? b[0] + a[3] : b[4]);
        int best = Math.max(Math.max(a[5], b[5]), Math.max(a[4] + b[1], a[3] + b[2]));
        c[0] = a[0] + b[0];
        c[1] = p0;
        c[2] = p1;
        c[3] = s0;
        c[4] = s1;
        c[5] = best;
    }

    static void leaf(int[] node, int rise, int P) {
        int free = rise <= 0 ? 1 : 0;
        int pass = rise <= P || rise <= 0 ? 1 : 0;
        node[0] = 1;
        node[1] = node[3] = free;
        node[2] = node[4] = node[5] = pass;
    }

    static int[] longestRolls(int[] h, int P, int[][] changes) {
        int n = h.length, size = 1;
        while (size < n) size *= 2;
        int[] d = new int[n];
        int[][] tree = new int[2 * size][6];
        for (int i = 0; i < 2 * size; i++) tree[i][0] = 1;
        for (int i = 0; i + 1 < n; i++) {
            d[i] = h[i + 1] - h[i];
            leaf(tree[size + i], d[i], P);
        }
        for (int i = size - 1; i > 0; i--) join(tree[i], tree[2 * i], tree[2 * i + 1]);
        int[] answer = new int[changes.length];
        for (int q = 0; q < changes.length; q++) {
            int l = changes[q][0], r = changes[q][1], x = changes[q][2];
            int[] ends = {l - 2, r - 1}, delta = {x, -x};
            for (int k = 0; k < 2; k++) {
                int at = ends[k];
                if (at < 0 || at >= n - 1) continue;
                d[at] += delta[k];
                int node = size + at;
                leaf(tree[node], d[at], P);  // viz: step
                for (node >>= 1; node > 0; node >>= 1) join(tree[node], tree[2 * node], tree[2 * node + 1]);
            }
            answer[q] = tree[1][5] + 1;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), P = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        int[][] changes = new int[q][3];
        for (int k = 0; k < q; k++)
            for (int j = 0; j < 3; j++) changes[k][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : longestRolls(h, P, changes)) out.append(v).append('\n');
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
