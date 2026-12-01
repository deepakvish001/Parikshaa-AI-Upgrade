import java.io.*;
import java.util.*;

public class Main {
    static void solve(int n, int x, int y, StringBuilder out) {
        // TODO: append n lines "a b" that use every token 1..2n once, include the team x y,
        // and have gcd(a, b) = 1 in every team. Or append -1.
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), x = in.nextInt(), y = in.nextInt();
            solve(n, x, y, out);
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
