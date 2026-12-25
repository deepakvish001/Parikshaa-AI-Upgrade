import java.io.*;
import java.util.*;

public class Main {
    static final long NEG = -1000000000000000000L;
    static int[] L = new int[600005], R = new int[600005];
    static long[][] S = new long[600005][];
    static int used = 1;

    static long[] join(long[] a, long[] b) {
        return new long[] {Math.max(NEG, a[0] + b[0]), Math.max(a[1], a[0] + b[1]), Math.max(b[2], b[0] + a[2]),
                Math.max(Math.max(a[3], b[3]), a[2] + b[1])};
    }

    static int put(int old, int lo, int hi, int pos, long x) {
        int node = used++;
        L[node] = L[old];
        R[node] = R[old];
        if (lo == hi) {
            S[node] = new long[] {x, x, x, x};
            return node;
        }
        int mid = (lo + hi) / 2;
        if (pos <= mid) L[node] = put(L[old], lo, mid, pos, x);
        else R[node] = put(R[old], mid + 1, hi, pos, x);
        S[node] = join(S[L[node]], S[R[node]]);
        return node;
    }

    static long[] read(int node, int lo, int hi, int first, int last) {
        if (node == 0 || (first <= lo && hi <= last)) return S[node];
        int mid = (lo + hi) / 2;
        if (last <= mid) return read(L[node], lo, mid, first, last);
        if (first > mid) return read(R[node], mid + 1, hi, first, last);
        return join(read(L[node], lo, mid, first, last), read(R[node], mid + 1, hi, first, last));
    }

    // g[0..n-1] gains, y[0..n-1] opening years; question i is l[i], r[i], year[i]. Return {ok, best} pairs.
    static long[][] bestBlock(int n, int[] g, int[] y, int q, int[] l, int[] r, int[] year) {
        S[0] = new long[] {NEG, NEG, NEG, NEG};
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) y[i] * 100000 + i;
        Arrays.sort(order);
        int[] root = new int[n + 1];
        for (int j = 0; j < n; j++) {
            int i = (int) (order[j] % 100000);
            root[j + 1] = put(root[j], 1, n, i + 1, g[i]);
        }
        long[][] answers = new long[q][];
        for (int i = 0; i < q; i++) {
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (order[mid] / 100000 <= year[i]) lo = mid + 1;
                else hi = mid;
            }
            long best = read(root[lo], 1, n, l[i], r[i])[3];
            if (best > NEG / 2) answers[i] = new long[] {1, best};  // viz: block
            else answers[i] = new long[] {0, 0};
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] g = new int[n], y = new int[n], l = new int[q], r = new int[q], year = new int[q];
        for (int i = 0; i < n; i++) g[i] = in.nextInt();
        for (int i = 0; i < n; i++) y[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            year[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] row : bestBlock(n, g, y, q, l, r, year)) {
            if (row[0] == 1) out.append(row[1]).append('\n');
            else out.append("NONE\n");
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
