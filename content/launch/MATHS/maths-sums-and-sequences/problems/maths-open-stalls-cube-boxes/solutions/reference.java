import java.io.*;
import java.util.*;

public class Main {
    static long cubes(long x) {
        long half = x * (x + 1) / 2;
        return half * half;
    }

    // Return the sum of k*k*k for l <= k <= r where k is not a multiple of d.
    static long openSweets(long l, long r, long d) {
        long high = cubes(r) - d * d * d * cubes(r / d);
        long low = cubes(l - 1) - d * d * d * cubes((l - 1) / d);
        long total = high - low;  // viz: ask
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long l = in.nextLong();
            long r = in.nextLong();
            long d = in.nextLong();
            out.append(openSweets(l, r, d)).append('\n');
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
