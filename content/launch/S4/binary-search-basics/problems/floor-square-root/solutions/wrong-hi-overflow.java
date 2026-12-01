import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();
            // Mistake: hi = x is a correct bound, but then mid can be about 5 * 10^17, and
            // mid * mid is far past the long range: it wraps around and the comparison lies.
            long lo = 0, hi = x, r = 0;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                if (mid * mid <= x) { r = mid; lo = mid + 1; }
                else hi = mid - 1;
            }
            out.append(r).append('\n');
        }
        System.out.print(out);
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
