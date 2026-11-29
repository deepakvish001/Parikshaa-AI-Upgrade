import java.io.*;
import java.util.*;

public class Main {
    // a points to main's array, so writing a[i] changes it.
    // l and r are 1-based and both ends are included.
    static void addRange(long[] a, int l, int r, long x) {
        for (int i = l - 1; i <= r - 1; i++) {
            a[i] += x;  // viz: add
        }
    }

    // Two answers in a small array {lo, hi}. Start both from a[0], never from 0.
    static long[] minAndMax(long[] a) {
        long lo = a[0];
        long hi = a[0];
        for (long v : a) {
            if (v < lo) lo = v;
            if (v > hi) hi = v;
        }
        return new long[] {lo, hi};  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int k = 0; k < q; k++) {
            int l = in.nextInt(), r = in.nextInt();
            long x = in.nextLong();
            addRange(a, l, r, x);
        }
        long[] m = minAndMax(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n').append(m[0]).append(' ').append(m[1]).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
