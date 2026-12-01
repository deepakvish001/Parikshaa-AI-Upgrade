import java.io.*;
import java.util.*;

public class Main {
    // Fill every box i with the number of students in block i + 1, that is (i + 1) * (i + 1).
    static void fillSquares(long[] sq) {
        // TODO: your code here
    }

    // Return the number of students in block k (k is counted from 1), read from sq.
    static long kthSquare(long[] sq, int k) {
        // TODO: your code here
        return 0;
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
