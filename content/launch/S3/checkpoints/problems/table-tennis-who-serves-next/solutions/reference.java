import java.io.*;
import java.util.*;

public class Main {
    // Return 'A' or 'B': who serves the next point at the score a : b.
    static char serverNext(long k, long m, long a, long b) {
        long points = a + b;
        long moves = (a >= m && b >= m) ? 2 * m / k + points - 2 * m : points / k;
        return moves % 2 == 0 ? 'A' : 'B';  // viz: score
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long k = in.nextLong(), m = in.nextLong(), a = in.nextLong(), b = in.nextLong();
            out.append(serverNext(k, m, a, b)).append('\n');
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
