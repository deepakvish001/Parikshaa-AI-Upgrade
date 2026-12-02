import java.io.*;
import java.util.*;

// Mistake: reads the values as long, but keeps each difference and the gcd in an int. A difference
// above 2^31 - 1 wraps around, so the gcd is taken of the wrong numbers.
public class Main {
    static int euclid(int x, int y) {
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        int g = 0;
        for (int i = 1; i < n; i++) {
            int diff = (int) Math.abs(a[i] - a[0]);
            g = euclid(g, Math.abs(diff));
        }
        System.out.println(g != 0 ? Math.abs(g) : -1);
    }
}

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
