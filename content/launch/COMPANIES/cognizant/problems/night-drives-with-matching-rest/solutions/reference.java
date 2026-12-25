import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total pay under the run and rest rule.
    static long bestPay(int[] a) {
        int n = a.length;
        long[] topOne = new long[n + 4];
        long[] topTwo = new long[n + 4];
        for (int i = 0; i < n; i++) {
            long one = a[i] + Math.max(topOne[i + 2], topTwo[i + 1]);  // viz: single
            long two = 0;
            if (i >= 1) two = (long) a[i] + a[i - 1] + Math.max(topOne[i + 1], topTwo[i]);  // viz: double
            topOne[i + 4] = Math.max(topOne[i + 3], one);
            topTwo[i + 4] = Math.max(topTwo[i + 3], two);
        }
        return Math.max(topOne[n + 3], topTwo[n + 3]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestPay(a));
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
