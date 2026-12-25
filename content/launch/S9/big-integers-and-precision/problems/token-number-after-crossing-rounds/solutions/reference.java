import java.io.*;
import java.util.*;

public class Main {
    // k[i] is the step of round i+1. Return the token number as decimal text.
    static String originalToken(long n, int[] k) {
        final long base = 1000000000L;
        long[] x = new long[1200], q = new long[1200];
        int size = 0;
        for (long v = n; v > 0; v /= base) x[size++] = v % base;
        for (int i = k.length - 1; i >= 0; i--) {
            long d = k[i] - 1;
            System.arraycopy(x, 0, q, 0, size);
            for (int j = 0;; j++) {
                if (q[j] != 0) {
                    q[j]--;
                    break;
                }
                q[j] = base - 1;
            }
            long rest = 0;
            for (int j = size - 1; j >= 0; j--) {
                long cur = rest * base + q[j];
                q[j] = cur / d;
                rest = cur % d;
            }
            long carry = 0;
            for (int j = 0; j < size; j++) {
                long sum = x[j] + q[j] + carry;  // viz: round
                carry = sum >= base ? 1 : 0;
                x[j] = sum - carry * base;
            }
            if (carry != 0) x[size++] = 1;
        }
        StringBuilder out = new StringBuilder().append(x[size - 1]);
        for (int j = size - 2; j >= 0; j--) {
            String part = Long.toString(x[j]);
            for (int z = part.length(); z < 9; z++) out.append('0');
            out.append(part);
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int r = in.nextInt();
        int[] k = new int[r];
        for (int i = 0; i < r; i++) k[i] = in.nextInt();
        System.out.println(originalToken(n, k));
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
