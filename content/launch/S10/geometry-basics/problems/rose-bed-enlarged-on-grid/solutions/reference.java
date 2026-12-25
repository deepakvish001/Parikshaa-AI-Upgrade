import java.io.*;
import java.util.*;

public class Main {
    static long gcd(long a, long b) {
        return b == 0 ? Math.abs(a) : gcd(b, a % b);
    }

    // Corner i is at (x[i], y[i]). Return the smallest k.
    static long smallestScale(long m, long[] x, long[] y) {
        int n = x.length;
        long twice = 0, border = 0;
        for (int i = 0; i < n; i++) {
            int j = (i + n - 1) % n;
            twice += x[j] * y[i] - y[j] * x[i];
            border += gcd(x[i] - x[j], y[i] - y[j]);
        }
        twice = Math.abs(twice);
        long low = 1, high = 3000000000L;
        java.math.BigInteger need = java.math.BigInteger.valueOf(m);
        while (low < high) {
            long mid = (low + high) / 2;
            java.math.BigInteger k = java.math.BigInteger.valueOf(mid);
            java.math.BigInteger roses = java.math.BigInteger.valueOf(twice).multiply(k).subtract(java.math.BigInteger.valueOf(border)).multiply(k).shiftRight(1).add(java.math.BigInteger.ONE);  // viz: try
            if (roses.compareTo(need) >= 0) high = mid;
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long m = in.nextLong();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        System.out.println(smallestScale(m, x, y));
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
