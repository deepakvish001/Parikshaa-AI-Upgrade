import java.io.*;
import java.util.*;

public class Main {
    // Java has no long&, so the two answers come back in a small array: {total, evens}.
    static long[] stats(long[] a) {
        long total = 0;
        long evens = 0;
        for (long x : a) {
            total += x;  // viz: add
            if (x % 2 == 0) {
                evens++;  // viz: even
            }
        }
        return new long[] {total, evens};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] r = stats(a);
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
