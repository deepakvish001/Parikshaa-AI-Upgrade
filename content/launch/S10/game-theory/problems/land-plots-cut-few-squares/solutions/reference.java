import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i]: the sides of plot i + 1. Return {count, plot, c}.
    static long[] winningCuts(int n, long k, long[] a, long[] b) {
        long[] quotient = new long[n], belows = new long[n], values = new long[n];
        long total = 0;
        long[] steps = new long[100];
        for (int i = 0; i < n; i++) {
            long x = Math.max(a[i], b[i]), y = Math.min(a[i], b[i]);
            int len = 0;
            while (y != 0) {
                steps[len++] = x / y;
                long r = x % y;
                x = y;
                y = r;
            }
            long value = 0, below = 0;
            for (int j = len - 1; j >= 0; j--) {
                below = value;
                long m = steps[j] % (k + 1);
                if (m == 0) value = below;
                else value = m <= below ? m - 1 : m;  // viz: fold
            }
            quotient[i] = steps[0];
            belows[i] = below;
            values[i] = value;
            total ^= value;
        }
        long count = 0, first = 0, cut = 0;
        for (int i = 0; i < n; i++) {
            long q = quotient[i], below = belows[i], value = values[i];
            long target = total ^ value;
            if (target == value || target > k) continue;
            long m = target == below ? 0 : (target < below ? target + 1 : target);
            long c = ((q % (k + 1)) - m + (k + 1)) % (k + 1);
            if (c <= q) {
                count++;
                if (first == 0) {
                    first = i + 1;
                    cut = c;
                }
            }
        }
        return new long[] {count, first, cut};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        long[] answer = winningCuts(n, k, a, b);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
