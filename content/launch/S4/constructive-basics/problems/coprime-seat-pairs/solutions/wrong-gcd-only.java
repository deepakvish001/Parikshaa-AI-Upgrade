import java.io.*;
import java.util.*;

// Mistake: checks only gcd(x, y) = 1 and forgets parity. With 2 odd friends (like 1 and 3) the
// evens left over outnumber the odds, so some team gets 2 evens; it prints 2 4 for n = 2, x = 1, y = 3.
public class Main {
    static long gcdOf(long a, long b) {
        while (b != 0) { long r = a % b; a = b; b = r; }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), x = in.nextInt(), y = in.nextInt();
            if (gcdOf(x, y) != 1) {
                out.append("-1\n");
                continue;
            }
            int a = Math.min(x, y), b = Math.max(x, y);
            boolean[] used = new boolean[2 * n + 2];
            used[x] = used[y] = true;
            out.append(x).append(' ').append(y).append('\n');
            if (a % 2 == 0 && b + 1 <= 2 * n) {
                used[1] = used[b + 1] = true;
                out.append("1 ").append(b + 1).append('\n');
            }
            int prev = 0;
            for (int v = 1; v <= 2 * n; v++) {
                if (used[v]) continue;
                if (prev == 0) prev = v;
                else {
                    out.append(prev).append(' ').append(v).append('\n');
                    prev = 0;
                }
            }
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
