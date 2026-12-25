import java.io.*;
import java.util.*;

public class Main {
    // a chairs in row 1, each next row d more, n rows. Return all the chairs.
    static long totalChairs(long a, long d, long n) {
        return n * (2 * a + (n - 1) * d) / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        long[] totals = new long[t];
        for (int i = 0; i < t; i++) {
            long a = in.nextLong();
            long d = in.nextLong();
            long n = in.nextLong();
            totals[i] = totalChairs(a, d, n);  // viz: hall
        }
        for (long total : totals) System.out.println(total);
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
