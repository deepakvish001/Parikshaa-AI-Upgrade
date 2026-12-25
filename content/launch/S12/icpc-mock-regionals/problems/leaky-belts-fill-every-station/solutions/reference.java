import java.io.*;
import java.util.*;

public class Main {
    static boolean possible(long[] a, long[] w, long T) {
        long carry = 0;
        for (int i = 0; i + 1 < a.length; i++) {
            long have = a[i] + carry - T;
            if (have >= 0) carry = have > w[i] ? have - w[i] : 0;
            else carry = have - w[i];
        }
        return a[a.length - 1] + carry >= T;
    }

    static long bestStock(long[] a, long[] w) {
        long low = 0, high = 0;
        for (long x : a) high = Math.max(high, x);
        while (low < high) {
            long mid = (low + high + 1) / 2;  // viz: try
            if (possible(a, w, mid)) low = mid;
            else high = mid - 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n], w = new long[n - 1];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i + 1 < n; i++) w[i] = in.nextLong();
        System.out.println(bestStock(a, w));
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
