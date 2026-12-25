import java.io.*;
import java.util.*;

public class Main {
    static int digitSum(long x) {
        int s = 0;
        for (; x > 0; x /= 10) s += (int) (x % 10);
        return s;
    }

    // Return how many s in 1..n start a book whose digit total is divisible by m.
    static long luckyBooks(long n, int k, int m) {
        int[] low = new int[1000], extra = new int[1000];
        int window = 0;
        for (int i = 0; i < k; i++) window += digitSum(i % 1000);
        for (int l = 0; l < 1000; l++) {
            low[l] = window;
            extra[l] = Math.max(0, l + k - 1000);
            window += digitSum((l + k) % 1000) - digitSum(l);
        }
        long[][] f = new long[19][m];
        f[0][0] = 1;
        for (int len = 0; len < 18; len++)
            for (int d = 0; d < 10; d++)
                for (int r = 0; r < m; r++) f[len + 1][(r + d) % m] += f[len][r];
        long high = n / 1000, last = n % 1000, total = 0;
        long p = 1;
        for (int t = 0; p - 1 < high; t++, p *= 10) {
            long full = high / (10 * p), rem = high % (10 * p);
            long[] base = new long[m], cnt = new long[m];
            char[] text = Long.toString(full).toCharArray();
            int prefix = 0;
            for (int i = 0; i < text.length; i++) {
                long[] row = f[text.length - 1 - i];
                for (int v = 0; v < text[i] - '0'; v++)
                    for (int r = 0; r < m; r++) base[(r + prefix + v) % m] += row[r];
                prefix += text[i] - '0';
            }
            int own = digitSum(full);
            for (int d = 0; d < 9; d++) {
                int shift = d + 9 * t;
                for (int r = 0; r < m; r++) cnt[(r + shift) % m] += base[r];
                if (d * p + p - 1 < rem) cnt[(own + shift) % m] += 1;  // viz: group
            }
            int step = 1 - 9 * Math.min(t, 1);
            int[] hist = new int[m];
            for (int l = 0; l < 1000; l++) hist[Math.floorMod(low[l] + extra[l] * step, m)]++;
            for (int r = 0; r < m; r++) total += cnt[r] * hist[(int) ((m - (long) k * r % m) % m)];
        }
        int now = digitSum(high), after = digitSum(high + 1);
        for (int l = 0; l <= last; l++)
            if (Math.floorMod(k * now + low[l] + extra[l] * (after - now), m) == 0) total++;
        if (low[0] % m == 0) total--;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int k = in.nextInt();
        int m = in.nextInt();
        System.out.println(luckyBooks(n, k, m));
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
