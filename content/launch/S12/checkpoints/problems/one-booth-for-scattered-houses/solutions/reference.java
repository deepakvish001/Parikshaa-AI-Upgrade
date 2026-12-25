import java.io.*;
import java.util.*;

public class Main {
    static long[] boothSpots(int n, long[] x, long[] y) {
        long uLo = Long.MAX_VALUE, uHi = Long.MIN_VALUE, vLo = Long.MAX_VALUE, vHi = Long.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            long u = x[i] + y[i], v = x[i] - y[i];
            uLo = Math.min(uLo, u); uHi = Math.max(uHi, u);
            vLo = Math.min(vLo, v); vHi = Math.max(vHi, v);  // viz: house
        }
        long d = (Math.max(uHi - uLo, vHi - vLo) + 1) / 2;
        while (true) {
            long a = uHi - d, b = uLo + d;
            long p = vHi - d, q = vLo + d;
            long evenU = (b >> 1) - ((a - 1) >> 1);
            long evenV = (q >> 1) - ((p - 1) >> 1);
            long ways = evenU * evenV + (b - a + 1 - evenU) * (q - p + 1 - evenV);
            if (ways > 0) return new long[] {d, ways};
            d++;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], y = new long[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
        }
        long[] answer = boothSpots(n, x, y);
        System.out.println(answer[0] + " " + answer[1]);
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
