import java.io.*;
import java.util.*;

public class Main {
    static final int[] BEFORE = {0, 0, 4, 5, 6, 8, 9, 10, 14, 14, 15};

    static long upto(long n) {
        long total = 0;
        for (long power = 1; power <= n; power *= 10) {
            long moves = n / power;
            total += moves / 10 * BEFORE[10] + BEFORE[(int) (moves % 10)];  // viz: place
            if (power > n / 10) break;
        }
        return total;
    }

    static long lampsLit(long L, long R) {
        return upto(R) - upto(L);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long L = in.nextLong(), R = in.nextLong();
            out.append(lampsLit(L, R)).append('\n');
        }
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
