import java.io.*;
import java.util.*;

public class Main {
    static long triangle(long s) {
        return s < 0 ? 0 : (s + 1) * (s + 2) / 2;
    }

    static long atMost(long s, long w, long h) {
        return triangle(s) - triangle(s - w) - triangle(s - h) + triangle(s - w - h);
    }

    static long countPlots(long x, long y, long p, int e) {
        final long M = 1000000007;
        long[][] now = new long[8][61];
        now[3][0] = 1;  // index = carry * 4 + fx * 2 + fy
        while (x > 0 || y > 0) {
            long a = x % p, b = y % p;
            x /= p;
            y /= p;
            long[] x0 = {0, a, a + 1}, w = {a, 1, p - 1 - a};
            long[] y0 = {0, b, b + 1}, h = {b, 1, p - 1 - b};
            long[][] following = new long[8][61];
            for (int state = 0; state < 8; state++) {
                int carry = state / 4, fx = state / 2 % 2, fy = state % 2;
                long[] moves = new long[8];
                for (int i = 0; i < 3; i++)
                    for (int j = 0; j < 3; j++) {
                        if (w[i] == 0 || h[j] == 0) continue;
                        long stay = atMost(p - 1 - carry - x0[i] - y0[j], w[i], h[j]);
                        int nx = i == 1 ? fx : (i == 0 ? 1 : 0), ny = j == 1 ? fy : (j == 0 ? 1 : 0);
                        int low = nx * 2 + ny;
                        moves[low] = (moves[low] + stay) % M;
                        moves[4 + low] = (moves[4 + low] + w[i] * h[j] - stay) % M;
                    }
                for (int key = 0; key < 8; key++) {
                    int out = key / 4;
                    for (int k = 0; k + out <= e; k++) following[key][k + out] = (following[key][k + out] + now[state][k] * moves[key]) % M;
                }
            }
            now = following;  // viz: digit
        }
        return (now[3][e] + now[7][e]) % M;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long x = in.nextLong(), y = in.nextLong(), p = in.nextLong();
            int e = in.nextInt();
            System.out.println(countPlots(x, y, p, e));
        }
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
