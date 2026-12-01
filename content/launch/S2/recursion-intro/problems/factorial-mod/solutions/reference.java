import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long factMod(long n) {
        // Base case: 0! = 1! = 1.
        if (n <= 1) {
            return 1;  // viz: base
        }
        // Leap of faith: factMod(n - 1) is (n - 1)! mod MOD. Multiply by n, then take % again.
        // rest < MOD and n <= 5000, so n * rest < 5.1e12 fits easily in long.
        long rest = factMod(n - 1);  // viz: back
        return n * rest % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long answer = factMod(n);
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
