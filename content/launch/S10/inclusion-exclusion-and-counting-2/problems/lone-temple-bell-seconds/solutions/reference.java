import java.io.*;
import java.util.*;

public class Main {
    static long both(long a, long b) {
        return b == 0 ? a : both(b, a % b);
    }

    static long soloSeconds(long T, long[] period) {
        int k = period.length;
        long[] common = new long[1 << k];
        common[0] = 1;
        long total = 0;
        for (int mask = 1; mask < (1 << k); mask++) {
            int low = Integer.numberOfTrailingZeros(mask);
            long before = common[mask & (mask - 1)];
            long step = before / both(before, period[low]);
            common[mask] = step > T / period[low] ? T + 1 : step * period[low];
            long size = Integer.bitCount(mask);
            long weight = size % 2 == 1 ? size : -size;
            total += weight * (T / common[mask]);  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long T = in.nextLong();
        long[] period = new long[k];
        for (int i = 0; i < k; i++) period[i] = in.nextLong();
        System.out.println(soloSeconds(T, period));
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
