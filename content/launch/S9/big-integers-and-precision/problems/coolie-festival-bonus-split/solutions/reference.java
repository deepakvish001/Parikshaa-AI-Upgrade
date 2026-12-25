import java.io.*;
import java.util.*;

public class Main {
    // Return the rupees of each coolie.
    static long[] shareBonus(long money, long[] bags) {
        int n = bags.length;
        long total = 0;
        for (long b : bags) total += b;
        long[] pay = new long[n];
        long[][] rest = new long[n][];
        long left = money;
        java.math.BigInteger m = java.math.BigInteger.valueOf(money);
        java.math.BigInteger t = java.math.BigInteger.valueOf(total);
        for (int i = 0; i < n; i++) {
            java.math.BigInteger[] qr = m.multiply(java.math.BigInteger.valueOf(bags[i])).divideAndRemainder(t);
            pay[i] = qr[0].longValue();  // viz: share
            rest[i] = new long[] {qr[1].longValue(), i};
            left -= pay[i];
        }
        java.util.Arrays.sort(rest, (x, y) -> x[0] != y[0] ? Long.compare(y[0], x[0]) : Long.compare(x[1], y[1]));
        for (int k = 0; k < left; k++) {
            pay[(int) rest[k][1]]++;  // viz: extra
        }
        return pay;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long money = in.nextLong();
        long[] bags = new long[n];
        for (int i = 0; i < n; i++) bags[i] = in.nextLong();
        long[] pay = shareBonus(money, bags);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(pay[i]).append(i + 1 < n ? " " : "\n");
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
