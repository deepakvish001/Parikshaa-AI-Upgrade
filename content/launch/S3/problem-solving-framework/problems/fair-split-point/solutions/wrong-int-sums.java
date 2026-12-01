import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: every a_i fits in an int, so the sums are kept in int too. 3 days of
    // 10^9 already make 3 * 10^9 > 2147483647: total, pre and the gap wrap.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int[] a = new int[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            a[i] = Integer.parseInt(next());
            total += a[i];
        }
        int best = -1, pre = 0, bestK = 0;
        for (int k = 1; k < n; k++) {
            pre += a[k - 1];
            int diff = Math.abs(2 * pre - total);
            if (best < 0 || diff < best) {
                best = diff;
                bestK = k;
            }
        }
        System.out.println(best + " " + bestK);
    }
}
