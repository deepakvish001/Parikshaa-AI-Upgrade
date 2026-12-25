import java.io.*;
import java.util.*;

public class Main {
    // Return the total steps for every query, in order.
    static long[] levelSteps(int[] a, int[] queries) {
        int[] b = a.clone();
        Arrays.sort(b);
        int n = b.length;
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + b[i];
        long[] out = new long[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int x = queries[j];
            int lo = 0, hi = n;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (b[mid] <= x) lo = mid + 1;
                else hi = mid;
            }
            long low = (long) x * lo - pre[lo];
            long high = pre[n] - pre[lo] - (long) x * (n - lo);
            out[j] = low + high;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] queries = new int[q];
        for (int i = 0; i < q; i++) queries[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long r : levelSteps(a, queries)) sb.append(r).append('\n');
        System.out.print(sb);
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
