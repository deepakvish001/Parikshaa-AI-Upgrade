import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the boxes of r are long, but a[i] + a[n - 1 - i] adds two ints, so the sum
    // overflows before it is stored. 2000000000 + 2000000000 becomes -294967296.
    static long[] mirrorPairSums(int[] a) {
        int n = a.length;
        int m = (n + 1) / 2;
        long[] r = new long[m];
        for (int i = 0; i < m; i++) {
            r[i] = a[i] + a[n - 1 - i];
        }
        return r;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] r = mirrorPairSums(a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < r.length; i++) {
            if (i > 0) out.append(' ');
            out.append(r[i]);
        }
        System.out.println(out);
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
