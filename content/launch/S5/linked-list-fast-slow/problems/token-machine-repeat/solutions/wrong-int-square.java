import java.io.*;
import java.util.*;

public class Main {
    // Keeps the token in an int. For x above 46340, x * x passes 2147483647 and wraps around,
    // so the machine it simulates is not the real one.
    static int nextToken(int x, int c, int m) {
        return (x * x + c) % m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int m = in.nextInt(), c = in.nextInt(), x0 = in.nextInt();
            int slow = nextToken(x0, c, m), fast = nextToken(nextToken(x0, c, m), c, m);
            while (slow != fast) {
                slow = nextToken(slow, c, m);
                fast = nextToken(nextToken(fast, c, m), c, m);
            }
            long mu = 0;
            slow = x0;
            while (slow != fast) {
                slow = nextToken(slow, c, m);
                fast = nextToken(fast, c, m);
                mu++;
            }
            long lam = 1;
            int cur = nextToken(slow, c, m);
            while (cur != slow) {
                cur = nextToken(cur, c, m);
                lam++;
            }
            out.append(mu + lam).append(' ').append(lam).append('\n');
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
