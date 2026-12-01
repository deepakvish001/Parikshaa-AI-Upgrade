import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long x = in.nextLong();
            long s = Math.abs(x);
            // Mistake: hi = s is a true bound, but for a big s the first mid is about 5 * 10^17 and
            // mid * mid * mid wraps around the long range, so the search goes the wrong way.
            long lo = 0, hi = s;
            String ans = "NO";
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                long cube = mid * mid * mid;
                if (cube == s) { ans = Long.toString(x < 0 ? -mid : mid); break; }
                if (cube < s) lo = mid + 1;
                else hi = mid - 1;
            }
            out.append(ans).append('\n');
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
