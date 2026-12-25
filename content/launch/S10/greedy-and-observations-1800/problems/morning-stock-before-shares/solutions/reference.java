import java.io.*;
import java.util.*;

public class Main {
    static long morningStock(long F, long[] d, long[] c) {
        long need = F;
        for (int i = d.length - 1; i >= 0; i--) {
            long m = need + c[i];
            need = m > 0 ? m + (m - 1) / (d[i] - 1) : 0;  // viz: back
            if (need > 1000000000000000L) return -1;
        }
        return need;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long F = in.nextLong();
        long[] d = new long[n];
        long[] c = new long[n];
        for (int i = 0; i < n; i++) {
            d[i] = in.nextLong();
            c[i] = in.nextLong();
        }
        System.out.println(morningStock(F, d, c));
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
