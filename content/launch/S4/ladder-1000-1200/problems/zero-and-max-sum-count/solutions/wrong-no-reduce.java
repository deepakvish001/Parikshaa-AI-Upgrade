import java.io.*;
import java.util.*;

// Mistake: uses n as the base without n % MOD. With n up to 10^18, ans * base and base * base
// overflow a long (up to 10^36) and wrap around before the % is taken.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        final long MOD = 1000000007L;
        while (t-- > 0) {
            long base = in.nextLong();
            long e = in.nextLong();
            long ans = 1;
            while (e > 0) {
                if ((e & 1) == 1) ans = ans * base % MOD;
                base = base * base % MOD;
                e >>= 1;
            }
            out.append(ans).append('\n');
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
