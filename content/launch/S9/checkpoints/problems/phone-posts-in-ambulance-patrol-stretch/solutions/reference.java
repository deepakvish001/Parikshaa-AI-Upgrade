import java.io.*;
import java.util.*;

public class Main {
    // Help posts stand at every multiple of k. Return the smallest length to add to [l, r].
    static long minExtension(long l, long r, long k, long m) {
        long first = -Math.floorDiv(-l, k);
        long last = Math.floorDiv(r, k);
        long need = m - (last - first + 1);  // viz: count
        if (need <= 0) return 0;
        long left = l - (first - 1) * k;
        long right = (last + 1) * k - r;
        if (need == 1) return Math.min(left, right);
        return left + right + (need - 2) * k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long l = in.nextLong(), r = in.nextLong(), k = in.nextLong(), m = in.nextLong();
            out.append(minExtension(l, r, k, m)).append('\n');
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
