import java.io.*;
import java.util.*;

public class Main {
    static long[] fewestPicks(int[] a, int[][] queries) {
        int[] up = a.clone();
        Arrays.sort(up);
        int n = up.length;
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + up[n - 1 - i];
        long[] answers = new long[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int t = queries[j][0], r = queries[j][1];
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (up[n - 1 - mid] >= r) lo = mid + 1;
                else hi = mid;
            }
            if (lo < t) {
                answers[j] = -1;  // viz: none
            } else {
                answers[j] = pre[t - 1] + (long) (lo - t + 1) * (r - 1) + pre[n] - pre[lo] + 1;  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] query : queries) {
            query[0] = in.nextInt();
            query[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long v : fewestPicks(a, queries)) out.append(v).append('\n');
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
