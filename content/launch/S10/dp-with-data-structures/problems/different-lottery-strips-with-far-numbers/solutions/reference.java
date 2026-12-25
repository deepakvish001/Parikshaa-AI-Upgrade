import java.io.*;
import java.util.*;

public class Main {
    static int below(long[] v, int m, long x) {
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (v[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static long countStrips(int n, long D, long[] a) {
        final long MOD = 1000000007L;
        long[] values = a.clone();
        Arrays.sort(values);
        int m = 0;
        for (int i = 0; i < n; i++) if (m == 0 || values[m - 1] != values[i]) values[m++] = values[i];
        long[] tree = new long[m + 1], current = new long[m];
        long total = 0;
        for (long x : a) {
            int p = below(values, m, x);
            int lo = below(values, m, x - D + 1);
            int hi = below(values, m, x + D);
            long near = 0;
            if (hi > lo) {
                for (int i = hi; i > 0; i -= i & -i) near += tree[i];
                for (int i = lo; i > 0; i -= i & -i) near -= tree[i];
            }
            long fresh = ((1 + total - near) % MOD + MOD) % MOD;  // viz: fresh
            long change = (fresh - current[p] + MOD) % MOD;
            current[p] = fresh;
            total = (total + change) % MOD;
            for (int i = p + 1; i <= m; i += i & -i) tree[i] += change;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long D = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(countStrips(n, D, a));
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
