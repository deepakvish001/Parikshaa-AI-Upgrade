import java.io.*;
import java.util.*;

public class Main {
    // Add x to positions l..r of a (1-based, both ends included).
    // Change the boxes of a itself: main uses the array after the call.
    static void addRange(long[] a, int l, int r, long x) {
        // TODO: your code here
    }

    // Return {lo, hi}: the smallest and the biggest value in a.
    static long[] minAndMax(long[] a) {
        // TODO: your code here
        return new long[] {0, 0};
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
