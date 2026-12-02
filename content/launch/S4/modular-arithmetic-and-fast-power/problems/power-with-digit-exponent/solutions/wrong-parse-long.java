import java.io.*;
import java.util.*;

// Mistake: reads the exponent with Long.parseLong. A long holds at most 19 digits, so an exponent
// with 20 or more digits throws NumberFormatException and the program crashes.
public class Main {
    static final long MOD = 1000000007L;

    static long powerMod(long a, long e) {
        long result = 1;
        a %= MOD;
        while (e > 0) {
            if ((e & 1) == 1) result = result * a % MOD;
            a = a * a % MOD;
            e >>= 1;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long a = in.nextLong();
            long b = Long.parseLong(in.next());
            out.append(powerMod(a, b)).append('\n');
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
