import java.io.*;
import java.util.*;

public class Main {
    static long dropsToAdd(int n, long[] a) {
        long sips = 0, last = 0, total = 0;
        for (int i = 0; i + 1 < n; i++) {
            last = Math.max(0, a[i] - last);  // viz: pair
            sips += last;
        }
        if (a[n - 1] > last) {
            sips += a[n - 1] - last;  // viz: end
        }
        for (long v : a) total += v;
        return 2 * sips - total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(dropsToAdd(n, a));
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
