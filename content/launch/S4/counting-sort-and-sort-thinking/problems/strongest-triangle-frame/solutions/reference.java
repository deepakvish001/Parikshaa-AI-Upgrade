import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);   // stick lengths, shortest first
        // (limit, customer index) packed in 1 long: limit * q + index, so a plain sort orders by limit
        long[] qs = new long[q];
        for (int k = 0; k < q; k++) qs[k] = in.nextLong() * q + k;
        Arrays.sort(qs);   // customers by limit, smallest first
        long[] ans = new long[q];
        long best = 0;   // the largest perimeter using only the sticks a[0..j-1]
        int j = 0;       // a[0..j-1] are the sticks that fit under the current limit
        for (long code : qs) {
            long x = code / q;
            int k = (int) (code % q);
            while (j < n && a[j] <= x) {
                // a[j] is the longest stick so far; its best partners are its 2 neighbours below
                if (j >= 2 && a[j - 2] + a[j - 1] > a[j]) best = a[j - 2] + a[j - 1] + a[j];
                j++;   // viz: add
            }
            ans[k] = best;   // viz: answer
        }
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) out.append(ans[k]).append('\n');
        System.out.print(out);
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
