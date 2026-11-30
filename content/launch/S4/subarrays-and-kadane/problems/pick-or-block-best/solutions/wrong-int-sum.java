import java.io.*;
import java.util.*;

// Mistake: keeps the totals in int. 3 rounds of 10^9 already make 3 * 10^9, more than
// 2^31 - 1, so the sums wrap to negative numbers.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        int posSum = Math.max(v[0], 0), top = v[0], cur = v[0], best = v[0];
        for (int i = 1; i < n; i++) {
            if (v[i] > 0) posSum += v[i];
            top = Math.max(top, v[i]);
            cur = Math.max(v[i], cur + v[i]);
            best = Math.max(best, cur);
        }
        int pick = top > 0 ? posSum : top;
        System.out.println(pick + " " + best);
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
