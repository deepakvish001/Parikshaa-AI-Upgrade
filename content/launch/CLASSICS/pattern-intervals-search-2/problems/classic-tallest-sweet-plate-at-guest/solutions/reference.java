import java.io.*;
import java.util.*;

public class Main {
    static long side(long v, long length) {
        if (v > length) return length * (2 * v - 1 - length) / 2;
        return v * (v - 1) / 2 + length - (v - 1);
    }

    // Return the largest number of laddoos plate k can have.
    static int mostLaddoos(int n, int k, int s) {
        long lo = 1, hi = s;
        while (lo < hi) {
            long mid = (lo + hi + 1) / 2;
            long total = mid + side(mid, k - 1) + side(mid, n - k);
            if (total <= s) lo = mid;  // viz: try
            else hi = mid - 1;
        }
        return (int) lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int s = in.nextInt();
        System.out.println(mostLaddoos(n, k, s));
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
