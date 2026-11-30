import java.io.*;
import java.util.*;

public class Main {
    // Box i is block i + 1, which has (i + 1) * (i + 1) students. 10^5 squared is 10^10,
    // more than an int can hold, so the side and the boxes are long.
    static void fillSquares(long[] sq) {
        int n = sq.length;
        for (int i = 0; i < n; i++) {
            long side = i + 1;
            sq[i] = side * side;  // viz: fill
        }
    }

    // Block k (counted from 1) lives in box k - 1.
    static long kthSquare(long[] sq, int k) {
        return sq[k - 1];  // viz: ask
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] sq = new long[n];
        fillSquares(sq);
        StringBuilder out = new StringBuilder();
        for (int p = 0; p < q; p++) {
            int k = in.nextInt();
            out.append(kthSquare(sq, k)).append('\n');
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
