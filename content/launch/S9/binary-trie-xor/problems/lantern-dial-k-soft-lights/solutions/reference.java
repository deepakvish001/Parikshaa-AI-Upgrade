import java.io.*;
import java.util.*;

public class Main {
    // best {limit, x} on the low bits 0..b for the codes a[l..r-1]
    static int[] solve(int[] a, int l, int r, int b, int k) {
        if (b < 0) return new int[] {0, 0};
        if (k == 1) return new int[] {0, a[l] & ((2 << b) - 1)};  // viz: one
        int start = ((a[l] >> (b + 1)) << (b + 1)) | (1 << b);
        int lo = l, hi = r;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < start) lo = mid + 1;
            else hi = mid;
        }
        int m = lo;  // viz: split
        int[] best = null;
        if (k <= m - l) best = better(best, solve(a, l, m, b - 1, k));
        if (k <= r - m) {
            int[] p = solve(a, m, r, b - 1, k);
            best = better(best, new int[] {p[0], p[1] | (1 << b)});
        }
        if (best == null) {
            int[] p = solve(a, m, r, b - 1, k - (m - l));
            best = new int[] {p[0] | (1 << b), p[1]};
            int[] q = solve(a, l, m, b - 1, k - (r - m));
            best = better(best, new int[] {q[0] | (1 << b), q[1] | (1 << b)});
        }
        return best;  // viz: pick
    }

    static int[] better(int[] x, int[] y) {
        if (x == null || y[0] < x[0] || (y[0] == x[0] && y[1] < x[1])) return y;
        return x;
    }

    static int[] softDial(int n, int k, int[] a) {
        Arrays.sort(a);
        int top = -1;
        while ((a[n - 1] >> (top + 1)) > 0) top++;
        return solve(a, 0, n, top, k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = softDial(n, k, a);
        System.out.println(answer[0] + " " + answer[1]);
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
