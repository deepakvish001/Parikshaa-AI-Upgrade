import java.io.*;
import java.util.*;

public class Main {
    static long countMarked(long n, int K) {
        int r = (int) Math.sqrt((double) n);
        byte[] omega = new byte[r + 1];
        boolean[] used = new boolean[r + 1];
        for (int p = 2; p <= r; p++) {
            if (omega[p] != 0) continue;
            for (int m = p; m <= r; m += p) omega[m]++;
            for (long m = (long) p * p; m <= r; m += (long) p * p) used[(int) m] = true;
        }
        long[] sums = new long[21];
        for (int m = 1; m <= r; m++) {
            int w = omega[m];  // viz: m
            if (!used[m]) sums[w] += n / ((long) m * m);
        }
        long total = 0;
        for (int w = K; w <= 20; w++) {
            long c = 1;
            for (int i = 1; i <= K; i++) c = c * (w - K + i) / i;
            total += ((w - K) % 2 == 1 ? -c : c) * sums[w];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int K = in.nextInt();
        System.out.println(countMarked(n, K));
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
