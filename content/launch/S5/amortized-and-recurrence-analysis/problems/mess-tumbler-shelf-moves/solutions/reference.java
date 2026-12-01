import java.io.*;
import java.util.*;

public class Main {
    static long totalMoves(long n, long c, long k) {
        // The first shelf has c slots. If n tumblers fit, nobody is ever moved.
        if (n <= c) return 0;  // viz: fits
        // A shelf change happens for every capacity c, c + k, c + 2k, ... that is at most n - 1.
        long m = (n - 1 - c) / k + 1;  // viz: count
        // Moves: c + (c + k) + ... + (c + (m - 1)k). k * m * (m - 1) stays below about 10^18.
        long moves = m * c + k * m * (m - 1) / 2;  // viz: total
        return moves;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), c = in.nextLong(), k = in.nextLong();
            out.append(totalMoves(n, c, k)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
