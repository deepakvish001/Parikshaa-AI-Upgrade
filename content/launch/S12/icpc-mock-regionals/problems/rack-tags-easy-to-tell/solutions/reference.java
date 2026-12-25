import java.io.*;
import java.util.*;

public class Main {
    static final int SIZE = 1 << 17;

    static int[] nearest(int n, int d, int[] a, boolean backwards) {
        int[] tree = new int[2 * SIZE];
        int[] found = new int[n];
        for (int step = 1; step <= n; step++) {
            int i = backwards ? n - step : step - 1;
            int lo = Math.max(1, a[i] - d) + SIZE, hi = Math.min(SIZE - 1, a[i] + d) + 1 + SIZE, best = 0;
            while (lo < hi) {
                if ((lo & 1) == 1) best = Math.max(best, tree[lo++]);
                if ((hi & 1) == 1) best = Math.max(best, tree[--hi]);
                lo >>= 1;
                hi >>= 1;
            }
            found[i] = best;
            for (int node = a[i] + SIZE; node > 0; node >>= 1) tree[node] = step;
        }
        return found;
    }

    // a has n tags; order k asks about positions l[k]..r[k] (from 1).
    static int[] clearTags(int n, int q, int d, int[] a, int[] l, int[] r) {
        int[] left = nearest(n, d, a, false), right = nearest(n, d, a, true);
        List<List<int[]>> events = new ArrayList<>();
        for (int i = 0; i < n + 2; i++) events.add(new ArrayList<>());
        for (int i = 1; i <= n; i++) {
            int low = left[i - 1];
            int high = right[i - 1] > 0 ? n + 1 - right[i - 1] : n + 1;
            events.get(low + 1).add(new int[] {i, high, 1});  // viz: box
            events.get(i + 1).add(new int[] {i, high, -1});
        }
        List<List<Integer>> asked = new ArrayList<>();
        for (int i = 0; i <= n; i++) asked.add(new ArrayList<>());
        for (int k = 0; k < q; k++) asked.get(l[k]).add(k);
        int[] fenwick = new int[n + 2], out = new int[q];
        for (int start = 1; start <= n; start++) {
            for (int[] e : events.get(start)) {
                for (int p = e[0]; p <= n; p += p & -p) fenwick[p] += e[2];
                for (int p = e[1]; p <= n; p += p & -p) fenwick[p] -= e[2];
            }
            for (int k : asked.get(start)) {
                int total = 0;
                for (int p = r[k]; p > 0; p -= p & -p) total += fenwick[p];
                out[k] = total;  // viz: ask
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), d = in.nextInt();
        int[] a = new int[n], l = new int[q], r = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int k = 0; k < q; k++) {
            l[k] = in.nextInt();
            r[k] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : clearTags(n, q, d, a, l, r)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
