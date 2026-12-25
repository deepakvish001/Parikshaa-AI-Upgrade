import java.io.*;
import java.util.*;

public class Main {
    // a holds the requests in order. Return the smallest opening cash.
    static long openingCash(int[] a) {
        int n = a.length;
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
        long[] after = total.clone();
        for (int i = n - 1; i >= 0; i--) after[i] = Math.min(after[i], after[i + 1]);
        long best = after[0], before = 0;
        for (int i = 1; i <= n; i++) {
            if (a[i - 1] < 0) best = Math.max(best, Math.min(before, after[i] - a[i - 1]));
            before = Math.min(before, total[i]);  // viz: step
        }
        return -best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(openingCash(a));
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
