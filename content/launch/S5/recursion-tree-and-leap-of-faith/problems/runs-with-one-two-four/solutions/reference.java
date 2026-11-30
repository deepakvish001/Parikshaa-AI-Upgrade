import java.io.*;
import java.util.*;

public class Main {
    static long ways(int n) {
        // Base case 1: the last shot went past the target, so this order is impossible.
        if (n < 0) return 0;  // viz: miss
        // Base case 2: exactly 0 runs left. Stopping here is one finished order.
        if (n == 0) return 1;  // viz: exact
        // Leap of faith: each call below already counts the orders for fewer runs.
        // The first ball is 1, 2 or 4; the rest of the innings is a smaller problem.
        long a = ways(n - 1);
        long b = ways(n - 2);
        long c = ways(n - 4);
        long total = a + b + c;  // viz: combine
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            out.append(ways(n)).append('\n');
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
