import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // The largest k with pre[k] <= b. pre[0] = 0 <= b always, so the answer is at least 0.
    static int mostItems(long[] pre, long b) {
        int lo = 0, hi = pre.length - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) >>> 1;
            if (pre[mid] <= b) lo = mid; else hi = mid - 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next()), q = Integer.parseInt(next());
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = Long.parseLong(next());
        Arrays.sort(p);
        long[] pre = new long[n + 1];
        for (int k = 1; k <= n; k++) {
            pre[k] = pre[k - 1] + p[k - 1];                                    // viz: build
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            long b = Long.parseLong(next());
            int k = mostItems(pre, b);
            out.append(k).append('\n');                                        // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
