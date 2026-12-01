import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong(), b = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long T = in.nextLong();
            long lo = 0, hi = Math.min(T, 1000000000L), ans = hi;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                // Mistake: a * mid * mid can be 10^27. A long silently wraps around, the value can
                // come out small or negative, and the search goes the wrong way.
                long dist = a * mid * mid + b * mid;
                if (dist >= T) { ans = mid; hi = mid - 1; }
                else lo = mid + 1;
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
