import java.io.*;
import java.util.*;

public class Main {
    static int[] L = new int[950005], R = new int[950005], num = new int[950005];
    static int used = 1;
    static final int TOP = 1000000000, LOG = 15;

    static int add(int old, int lo, int hi, int value) {
        int node = used++;
        L[node] = L[old];
        R[node] = R[old];
        num[node] = num[old] + 1;
        if (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (value <= mid) L[node] = add(L[old], lo, mid, value);
            else R[node] = add(R[old], mid + 1, hi, value);
        }
        return node;
    }

    static void collect(int x, int y, int z, int w, int lo, int hi, int need, List<Integer> found) {
        if (num[x] + num[y] - num[z] - num[w] <= need) return;
        if (lo == hi) {
            found.add(lo);
            return;
        }
        int mid = lo + (hi - lo) / 2;
        collect(L[x], L[y], L[z], L[w], lo, mid, need, found);
        collect(R[x], R[y], R[z], R[w], mid + 1, hi, need, found);
    }

    // c[1..n] codes, p[2..n] parents; question i is u[i], v[i], k[i]. Return the codes of every question.
    static List<List<Integer>> crowdedCodes(int n, int[] c, int[] p, int q, int[] u, int[] v, int[] k) {
        int[] root = new int[n + 1], depth = new int[n + 1];
        int[][] up = new int[LOG][n + 1];
        for (int bit = 0; bit < LOG; bit++) up[bit][0] = 1;
        for (int i = 1; i <= n; i++) {
            up[0][i] = p[i] > 0 ? p[i] : 1;
            for (int bit = 1; bit < LOG; bit++) up[bit][i] = up[bit - 1][up[bit - 1][i]];
            depth[i] = depth[p[i]] + 1;
            root[i] = add(root[p[i]], 1, TOP, c[i]);
        }
        List<List<Integer>> answers = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            int a = u[i], b = v[i];
            if (depth[a] < depth[b]) {
                a = v[i];
                b = u[i];
            }
            int steps = depth[a] - depth[b];
            for (int bit = 0; bit < LOG; bit++)
                if ((steps >> bit & 1) == 1) a = up[bit][a];
            for (int bit = LOG - 1; bit >= 0; bit--)
                if (up[bit][a] != up[bit][b]) {
                    a = up[bit][a];
                    b = up[bit][b];
                }
            int m = a == b ? a : up[0][a];
            int size = depth[u[i]] + depth[v[i]] - 2 * depth[m] + 1;
            List<Integer> found = new ArrayList<>();
            collect(root[u[i]], root[v[i]], root[m], root[p[m]], 1, TOP, size / k[i], found);
            answers.add(found);  // viz: route
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] c = new int[n + 1], p = new int[n + 1], u = new int[q], v = new int[q], k = new int[q];
        for (int i = 1; i <= n; i++) c[i] = in.nextInt();
        for (int i = 2; i <= n; i++) p[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            k[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (List<Integer> found : crowdedCodes(n, c, p, q, u, v, k)) {
            out.append(found.size());
            for (int code : found) out.append(' ').append(code);
            out.append('\n');
        }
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
