import java.io.*;
import java.util.*;

// Mistake: the textbook Kadane that starts best at 0 and resets the running sum to 0 when it
// goes negative. When every score is negative it prints 0 for (b), a block with no rounds.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] v = new long[n];
        for (int i = 0; i < n; i++) v[i] = in.nextLong();
        long posSum = 0, top = v[0];
        long cur = 0, best = 0;
        for (int i = 0; i < n; i++) {
            if (v[i] > 0) posSum += v[i];
            top = Math.max(top, v[i]);
            cur += v[i];
            if (cur < 0) cur = 0;
            best = Math.max(best, cur);
        }
        long pick = top > 0 ? posSum : top;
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
