import java.io.*;
import java.util.*;

public class Main {
    // k holds the decimal digits of the number of presses. Return the wheels after k presses.
    static long[] afterPresses(long[] size, long[] now, String k) {
        java.math.BigInteger carry = new java.math.BigInteger(k);
        long[] result = now.clone();
        for (int i = size.length - 1; i >= 0; i--) {
            java.math.BigInteger[] qr = carry.add(java.math.BigInteger.valueOf(result[i]))
                    .divideAndRemainder(java.math.BigInteger.valueOf(size[i]));
            carry = qr[0];
            result[i] = qr[1].longValue();  // viz: wheel
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] size = new long[n];
        long[] now = new long[n];
        for (int i = 0; i < n; i++) size[i] = in.nextLong();
        for (int i = 0; i < n; i++) now[i] = in.nextLong();
        long[] result = afterPresses(size, now, in.next());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(result[i]).append(i + 1 < n ? " " : "\n");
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
