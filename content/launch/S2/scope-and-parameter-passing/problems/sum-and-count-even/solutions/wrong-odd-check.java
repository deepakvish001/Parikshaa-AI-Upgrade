import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts odd values with x % 2 == 1 and returns n - odd. In Java, -3 % 2 is -1,
    // so negative odd values are not counted as odd and the even count comes out too big.
    static long[] stats(long[] a) {
        long total = 0;
        long odd = 0;
        for (long x : a) {
            total += x;
            if (x % 2 == 1) odd++;
        }
        return new long[] {total, a.length - odd};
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
