import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong(), R = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // For the stretches that END on day i:
        //   run_r = how many have every price <= R  (peak <= R): the length of the run of prices <= R
        //   run_l = how many have every price <  L  (peak <  L): the length of the run of prices <  L
        // A stretch has its peak in [L, R] exactly when its peak is <= R but not < L.
        // The count reaches n * (n + 1) / 2 = 2 * 10^10: long.
        long run_r = 0, run_l = 0, count = 0;
        for (int i = 0; i < n; i++) {
            run_r = (a[i] <= R) ? run_r + 1 : 0;
            run_l = (a[i] < L) ? run_l + 1 : 0;
            count += run_r - run_l;  // viz: end
        }
        System.out.println(count);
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
