import java.io.*;
import java.util.*;

public class Main {
    // Bug: the count and the total are int, so totals above 2147483647 wrap around.
    static int totalMoves(int n, int c, int k) {
        if (n <= c) return 0;
        int m = (n - 1 - c) / k + 1;
        int moves = m * c + k * m * (m - 1) / 2;
        return moves;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), c = in.nextInt(), k = in.nextInt();
            out.append(totalMoves(n, c, k)).append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
