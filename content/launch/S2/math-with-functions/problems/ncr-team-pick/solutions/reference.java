import java.io.*;
import java.util.*;

public class Main {
    // nCr without big factorials: multiply first, then divide, step by step.
    static long nCr(int n, int r) {
        if (r > n - r) r = n - r;  // C(n, r) = C(n, n - r)
        long c = 1;
        for (int i = 0; i < r; i++) {
            // After this line c is C(n, i + 1), always a whole number.
            c = c * (n - i) / (i + 1);  // viz: step
        }
        return c;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), r = in.nextInt();
            long answer = nCr(n, r);
            out.append(answer).append('\n');  // viz: print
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
