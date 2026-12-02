import java.io.*;
import java.util.*;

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
            // 2 even tokens share the factor 2, so every even token needs an odd partner. The friends'
            // team must be 1 odd + 1 even, or the evens left over outnumber the odds. And gcd(x, y) = 1.
            if (gcdOf(x, y) != 1 || (x + y) % 2 == 0) {
                out.append("-1\n");  // viz: impossible
                continue;
            }
            int a = Math.min(x, y), b = Math.max(x, y);
            boolean[] used = new boolean[2 * n + 2];
            used[x] = used[y] = true;
            out.append(x).append(' ').append(y).append('\n');
            if (a % 2 == 0) {
                // The free blocks 1..a-1 and b+1..2n have odd length. Token 1 is coprime to everything,
                // so team it with b + 1; then every free block has even length.
                used[1] = used[b + 1] = true;
                out.append("1 ").append(b + 1).append('\n');  // viz: special
            }
            int prev = 0;
            for (int v = 1; v <= 2 * n; v++) {
                if (used[v]) continue;
                if (prev == 0) {
                    prev = v;
                } else {
                    // Every free block has even length, so prev and v are neighbours: v = prev + 1.
                    out.append(prev).append(' ').append(v).append('\n');  // viz: pair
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
