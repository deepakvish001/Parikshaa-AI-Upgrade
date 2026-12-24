import java.io.*;
import java.util.*;

public class Main {
    // Check k is (l[k], x[k]). Return one answer for each check.
    static int[] daysCovered(int[] used, int[] l, long[] x) {
        int n = used.length;
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + used[i];
        int[] answer = new int[l.length];
        for (int k = 0; k < l.length; k++) {
            long limit = total[l[k] - 1] + x[k];
            int lo = l[k] - 1, hi = n;
            while (lo < hi) {
                int mid = (lo + hi + 1) / 2;
                if (total[mid] <= limit) {
                    lo = mid;  // viz: keep
                } else {
                    hi = mid - 1;  // viz: cut
                }
            }
            answer[k] = lo - (l[k] - 1);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] used = new int[n];
        for (int i = 0; i < n; i++) used[i] = in.nextInt();
        int[] l = new int[q];
        long[] x = new long[q];
        for (int k = 0; k < q; k++) {
            l[k] = in.nextInt();
            x[k] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int days : daysCovered(used, l, x)) out.append(days).append('\n');
        System.out.print(out);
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
