import java.io.*;
import java.util.*;

// Mistake: x is not reduced before "* x". v is below MOD but x can be 10^18, so v * x can reach
// about 10^27 and wraps around in a 64-bit long, giving a wrong (even negative) remainder.
public class Main {
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long v = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String op = in.next();
            long x = in.nextLong();
            if (op.equals("+")) v = (v + x) % MOD;
            else if (op.equals("-")) v = ((v - x) % MOD + MOD) % MOD;
            else v = v * x % MOD;
            out.append(v).append('\n');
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
