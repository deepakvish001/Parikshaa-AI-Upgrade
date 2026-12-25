import java.io.*;
import java.util.*;

public class Main {
    static int[] L = new int[1000005], R = new int[1000005], num = new int[1000005];
    static int used = 1;
    static final int TOP = 1000000000, LOG = 15;
    static int[][] up;
    static int[] depth;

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

    static int ancestor(int node, int level) {
        int steps = depth[node] - level;
        for (int bit = 0; bit < LOG; bit++)
            if ((steps >> bit & 1) == 1) node = up[bit][node];
        return node;
    }

    // order o: kind t[o], edition v[o], other numbers x[o], y[o], z[o]. Return the answers of kind 3.
    static List<Integer> registerKth(int q, int[] t, int[] v, int[] x, int[] y, int[] z) {
        up = new int[LOG][q + 1];
        depth = new int[q + 1];
        int[] root = new int[q + 1], end = new int[q + 1];
        int nodes = 1, editions = 1;
        List<Integer> answers = new ArrayList<>();
        for (int o = 0; o < q; o++) {
            int here = end[v[o]];
            if (t[o] == 1) {
                up[0][nodes] = here;
                for (int bit = 1; bit < LOG; bit++) up[bit][nodes] = up[bit - 1][up[bit - 1][nodes]];
                depth[nodes] = depth[here] + 1;
                root[nodes] = add(root[here], 1, TOP, x[o]);
                end[editions++] = nodes++;
            } else if (t[o] == 2) {
                end[editions++] = ancestor(here, depth[here] - x[o]);
            } else {
                int high = root[ancestor(here, y[o])];
                int low = root[ancestor(here, x[o] - 1)];
                int k = z[o], lo = 1, hi = TOP;
                while (lo < hi) {
                    int mid = lo + (hi - lo) / 2;
                    int count = num[L[high]] - num[L[low]];
                    if (k <= count) {
                        high = L[high];
                        low = L[low];
                        hi = mid;
                    } else {
                        k -= count;
                        high = R[high];
                        low = R[low];
                        lo = mid + 1;
                    }
                }
                answers.add(lo);  // viz: report
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] t = new int[q], v = new int[q], x = new int[q], y = new int[q], z = new int[q];
        for (int o = 0; o < q; o++) {
            t[o] = in.nextInt();
            v[o] = in.nextInt();
            x[o] = in.nextInt();
            if (t[o] == 3) {
                y[o] = in.nextInt();
                z[o] = in.nextInt();
            }
        }
        StringBuilder out = new StringBuilder();
        for (int value : registerKth(q, t, v, x, y, z)) out.append(value).append('\n');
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
