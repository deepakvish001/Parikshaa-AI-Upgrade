import java.io.*;
import java.util.*;

public class Main {
    // d[i]: minutes of department i + 1. complaints: bit masks. Return the smallest total.
    static long minOpenMinutes(int[] d, int[] complaints) {
        int k = d.length, m = complaints.length;
        int size = 1 << k;
        int[] inside = new int[size];
        for (int need : complaints) inside[need]++;
        for (int bit = 0; bit < k; bit++)
            for (int s = 0; s < size; s++)
                if ((s >> bit & 1) == 1) inside[s] += inside[s ^ (1 << bit)];
        int full = size - 1;
        long[] best = new long[size];
        Arrays.fill(best, Long.MAX_VALUE);
        best[0] = 0;
        for (int done = 0; done < full; done++) {
            long value = best[done];  // viz: set
            int closed = m - inside[done];
            int rest = full ^ done;
            for (int left = rest; left > 0; left &= left - 1) {
                int x = Integer.numberOfTrailingZeros(left), bit = 1 << x;
                long total = value + (long) d[x] * (closed - inside[rest ^ bit]);
                if (total < best[done | bit]) best[done | bit] = total;
            }
        }
        return best[full];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), m = in.nextInt();
        int[] d = new int[k];
        for (int i = 0; i < k; i++) d[i] = in.nextInt();
        int[] complaints = new int[m];
        for (int i = 0; i < m; i++) {
            int c = in.nextInt();
            while (c-- > 0) complaints[i] |= 1 << (in.nextInt() - 1);
        }
        System.out.println(minOpenMinutes(d, complaints));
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
