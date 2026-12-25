import java.io.*;
import java.util.*;

public class Main {
    static long countShapes(long n, long maxRows, long maxCols) {
        long total = 0;
        for (long d = 1; d * d <= n; d++) {
            if (n % d != 0) continue;  // viz: try
            long e = n / d;
            if (d <= maxRows && e <= maxCols) total++;
            if (d != e && e <= maxRows && d <= maxCols) total++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long maxRows = in.nextLong();
        long maxCols = in.nextLong();
        System.out.println(countShapes(n, maxRows, maxCols));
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
