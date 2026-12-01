import java.io.*;
import java.util.*;

public class Main {
    // Return -1 if a < b^d, 0 if a == b^d, 1 if a > b^d, without ever building a number above a * b.
    static int compareWithPower(long a, long b, int d) {
        long p = 1;
        for (int i = 0; i < d; i++) {
            // p * b > a exactly when p > a / b (integer division). Checking first avoids overflow.
            if (p > a / b) return -1;  // viz: over
            p *= b;  // viz: grow
        }
        int res = (p == a) ? 0 : (a > p ? 1 : -1);  // viz: decide
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            int d = in.nextInt();
            int r = compareWithPower(a, b, d);
            out.append(r < 0 ? "ROOT" : (r == 0 ? "EVEN" : "LEAVES")).append('\n');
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
