import java.io.*;
import java.util.*;

public class Main {
    // Return a new array {lo, hi}: the smallest and the largest reading in a.
    // Find both in one walk.
    static long[] coldestAndHottest(long[] a) {
        long lo = 0;
        long hi = 0;
        // TODO: your code here
        return new long[] {lo, hi};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] r = coldestAndHottest(a);
        System.out.println(r[0] + " " + r[1]);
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
