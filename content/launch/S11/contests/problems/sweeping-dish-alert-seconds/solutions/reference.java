import java.io.*;
import java.util.*;

public class Main {
    static long powerMod(long x, long e, long p) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * x % p;
            x = x * x % p;
            e >>= 1;
        }
        return r;
    }

    // return the number of seconds t < T at which the dish is on a watched direction
    static long countAlerts(long p, long a, long b, long x0, long T, int[] watched) {
        HashSet<Long> marks = new HashSet<>();
        for (int y : watched) marks.add((long) y);
        long hasStart = marks.contains(x0) ? 1 : 0;
        if (a == 0) return hasStart + (T - 1) * (marks.contains(b) ? 1 : 0);
        if (a == 1) {
            if (b == 0) return T * hasStart;
            long inverse = powerMod(b, p - 2, p), total = 0;
            for (int y : watched) {
                long first = (y - x0 + p) % p * inverse % p;
                if (first < T) total += (T - 1 - first) / p + 1;
            }
            return total;
        }
        long fixed = b * powerMod((1 - a + p) % p, p - 2, p) % p;
        long start = (x0 - fixed + p) % p;
        if (start == 0) return T * hasStart;
        long period = p - 1, rest = p - 1;
        for (long q = 2; rest > 1; q++) {
            if (q * q > rest) q = rest;
            if (rest % q == 0) {
                while (rest % q == 0) rest /= q;
                while (period % q == 0 && powerMod(a, period / q, p) == 1) period /= q;
            }
        }
        int block = (int) Math.min(period, (long) Math.sqrt((double) period * watched.length) + 1);
        int size = 1 << 22, mask = size - 1;
        int[] keys = new int[size];
        int[] where = new int[size];
        long power = 1;
        for (int j = 0; j < block; j++) {
            int at = ((int) power * -1640531535) >>> 10;
            while (keys[at] != 0) at = (at + 1) & mask;
            keys[at] = (int) power;  // viz: store
            where[at] = j;
            power = power * a % p;
        }
        long jump = powerMod(power, p - 2, p), scale = powerMod(start, p - 2, p);
        long jumps = (period + block - 1) / block, total = 0;
        for (int y : watched) {
            long value = (y - fixed + p) % p * scale % p;
            if (value == 0) continue;
            for (long i = 0; i < jumps; i++) {
                int at = ((int) value * -1640531535) >>> 10;
                while (keys[at] != 0 && keys[at] != (int) value) at = (at + 1) & mask;
                if (keys[at] != 0) {
                    long first = i * block + where[at];
                    if (first < T) total += (T - 1 - first) / period + 1;  // viz: hit
                    break;
                }
                value = value * jump % p;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong(), a = in.nextLong(), b = in.nextLong(), x0 = in.nextLong(), T = in.nextLong();
        int k = in.nextInt();
        int[] watched = new int[k];
        for (int i = 0; i < k; i++) watched[i] = in.nextInt();
        System.out.println(countAlerts(p, a, b, x0, T, watched));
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
