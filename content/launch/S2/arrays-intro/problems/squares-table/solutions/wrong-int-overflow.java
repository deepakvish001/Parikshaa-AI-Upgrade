import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the squares in an int array and multiplies two ints. 46341 * 46341 is more
    // than 2^31 - 1, so from block 46341 on the square wraps around to a wrong (even negative) number.
    static void fillSquares(int[] sq) {
        int n = sq.length;
        for (int i = 0; i < n; i++) {
            int side = i + 1;
            sq[i] = side * side;
        }
    }

    static int kthSquare(int[] sq, int k) {
        return sq[k - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] sq = new int[n];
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
