import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the lengths and the perimeter in int. a[j - 2] + a[j - 1] can pass 2^31 - 1 and wrap
    // to a negative number, so a real frame is rejected, and a perimeter near 3 * 10^9 wraps too.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        Arrays.sort(a);
        long[] qs = new long[q];
        for (int k = 0; k < q; k++) qs[k] = in.nextLong() * q + k;
        Arrays.sort(qs);
        int[] ans = new int[q];
        int best = 0;
        int j = 0;
        for (long code : qs) {
            long x = code / q;
            int k = (int) (code % q);
            while (j < n && a[j] <= x) {
                if (j >= 2 && a[j - 2] + a[j - 1] > a[j]) best = a[j - 2] + a[j - 1] + a[j];
                j++;
            }
            ans[k] = best;
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) out.append(ans[k]).append('\n');
        System.out.print(out);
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
