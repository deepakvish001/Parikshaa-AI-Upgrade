import java.io.*;
import java.util.*;

public class Main {
    // Bug: counts the changes in an array with an offset, as if every change were in -10^5..10^5.
    // Balances go up to 10^9 in size, so a change can be up to 2 * 10^9 and the index goes out of
    // the array (ArrayIndexOutOfBoundsException).
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] b = new long[n];
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        final int OFF = 100000;
        int[] cnt = new int[2 * OFF + 1];
        for (int i = 0; i + 1 < n; i++) cnt[(int) (b[i + 1] - b[i]) + OFF]++;
        int best = 0, bestCnt = 0;
        for (int d = -OFF; d <= OFF; d++) {
            if (cnt[d + OFF] > bestCnt) { best = d; bestCnt = cnt[d + OFF]; }
        }
        System.out.println(best + " " + bestCnt);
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
