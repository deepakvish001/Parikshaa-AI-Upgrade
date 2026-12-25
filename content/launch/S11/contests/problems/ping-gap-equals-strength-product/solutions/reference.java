import java.io.*;
import java.util.*;

public class Main {
    // a[0..n-1] are the strengths. Return the number of pairs i < j with j - i = a[i] * a[j].
    static long echoPairs(int n, int[] a) {
        long total = 0;
        for (int i = 0; i < n; i++) {
            long x = a[i];
            long limit = Math.min(x, (n - 1) / x);
            for (long v = 1; v <= limit; v++) {
                long right = i + x * v, left = i - x * v;
                if (right < n && a[(int) right] == v) total++;
                if (v < x && left >= 0 && a[(int) left] == v) total++;
            }  // viz: look
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(echoPairs(n, a));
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
