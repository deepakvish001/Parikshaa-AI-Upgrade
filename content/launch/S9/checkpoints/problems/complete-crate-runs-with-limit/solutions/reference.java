import java.io.*;
import java.util.*;

public class Main {
    // c[i] is the bit mask of crate i. Return the number of good runs.
    static long countRuns(int[] c, int b, int k) {
        int[] have = new int[b];
        int[] last = new int[b];
        Arrays.fill(last, -1);
        int low = 0;
        long good = 0;
        for (int r = 0; r < c.length; r++) {
            boolean over = false;
            for (int j = 0; j < b; j++) {
                if ((c[r] >> j & 1) != 0) {
                    have[j]++;
                    last[j] = r;
                    if (have[j] > k) over = true;
                }
            }
            while (over) {
                int gone = c[low++];
                over = false;
                for (int j = 0; j < b; j++) {
                    have[j] -= gone >> j & 1;
                    if (have[j] > k) over = true;
                }
            }
            int high = r;
            for (int j = 0; j < b; j++) high = Math.min(high, last[j]);
            good += Math.max(0, high - low + 1);  // viz: end
        }
        return good;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), b = in.nextInt(), k = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(countRuns(c, b, k));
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
