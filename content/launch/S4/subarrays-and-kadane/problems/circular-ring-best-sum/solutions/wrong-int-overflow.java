import java.io.*;
import java.util.*;

public class Main {
    // Bug: the idea is right, but the running blocks and the total are int. A block of a few
    // shops with profits near 10^9 passes 2^31 - 1 and wraps around to a wrong number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int x = in.nextInt();
        int total = x, hi = x, lo = x, bestHi = x, bestLo = x;
        for (int i = 1; i < n; i++) {
            x = in.nextInt();
            hi = Math.max(x, hi + x);
            lo = Math.min(x, lo + x);
            bestHi = Math.max(bestHi, hi);
            bestLo = Math.min(bestLo, lo);
            total += x;
        }
        int ans = bestHi < 0 ? bestHi : Math.max(bestHi, total - bestLo);
        System.out.println(ans);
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
}
