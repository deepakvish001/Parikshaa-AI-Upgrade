import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Return T(n) % MOD, where T(0) = 0, T(1) = 1, T(2) = 1, T(n) = T(n - 1) + T(n - 2) + T(n - 3).
    // n can be 10^5: plain recursion is far too slow. Use a loop that keeps only the last three values,
    // and take % MOD after every addition.
    static long tribMod(int n) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            out.append(tribMod(n)).append('\n');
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
