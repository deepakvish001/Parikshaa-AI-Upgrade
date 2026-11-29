import java.io.*;
import java.util.*;

public class Main {
    static int ackermann(int m, int n) {
        // Rule 1, the base case: A(0, n) = n + 1.
        if (m == 0) return n + 1;  // viz: zero
        // Rule 2: A(m, 0) = A(m - 1, 1). The first number gets smaller.
        if (n == 0) {
            int res = ackermann(m - 1, 1);  // viz: edge
            return res;
        }
        // Rule 3: A(m, n) = A(m - 1, A(m, n - 1)). First the inner call (same m, smaller n),
        // then the outer call (smaller m, with a possibly much bigger second number).
        int inner = ackermann(m, n - 1);  // viz: inner
        int res = ackermann(m - 1, inner);  // viz: outer
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int m = in.nextInt(), n = in.nextInt();
            out.append(ackermann(m, n)).append('\n');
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
