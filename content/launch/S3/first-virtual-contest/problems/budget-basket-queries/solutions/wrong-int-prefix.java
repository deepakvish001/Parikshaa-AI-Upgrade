import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Contest mistake: prices fit in int, so the prefix sums were made int too. After 3 prices
    // near 10^9 the sum wraps to a negative number, pre stops growing, and the search goes wrong.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next()), q = Integer.parseInt(next());
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = Integer.parseInt(next());
        Arrays.sort(p);
        int[] pre = new int[n + 1];
        for (int k = 1; k <= n; k++) pre[k] = pre[k - 1] + p[k - 1];
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long b = Long.parseLong(next());
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi + 1) >>> 1;
                if (pre[mid] <= b) lo = mid; else hi = mid - 1;
            }
            out.append(lo).append('\n');
        }
        System.out.print(out);
    }
}
