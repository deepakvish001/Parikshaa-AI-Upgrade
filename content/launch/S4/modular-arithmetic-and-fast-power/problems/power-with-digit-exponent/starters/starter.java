import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long solve(long a, String b) {
        // TODO: b is the exponent as a string of up to 10^5 digits.
        // Return a^b mod 1000000007 (with 0^0 = 1).
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long a = in.nextLong();
            String b = in.next();
            out.append(solve(a, b)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
