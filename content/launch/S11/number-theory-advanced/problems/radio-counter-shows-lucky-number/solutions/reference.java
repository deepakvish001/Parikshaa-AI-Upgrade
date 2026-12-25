import java.io.*;
import java.util.*;

public class Main {
    static long powMod(long b, long e, long m) {
        long r = 1 % m;
        for (; e > 0; e >>= 1, b = b * b % m)
            if ((e & 1) == 1) r = r * b % m;
        return r;
    }

    // Smallest t >= 1 with x * a^t = y (mod m) for x on the pure loop, or 0 if there is none.
    static long firstStep(long m, long a, long x, long y) {
        int block = (int) Math.sqrt((double) m) + 1;
        long[] table = new long[block];
        long value = y;
        for (int j = 0; j < block; j++) {
            table[j] = value * 65536 + j;
            value = value * a % m;
        }
        Arrays.sort(table);
        long jump = powMod(a, block, m);
        value = x;
        for (long i = 1; i <= block; i++) {
            value = value * jump % m;
            int low = 0, high = block;
            while (low < high) {
                int mid = (low + high) / 2;
                if (table[mid] < (value + 1) * 65536) low = mid + 1;
                else high = mid;
            }
            if (low > 0 && table[low - 1] / 65536 == value) {
                long t = i * block - table[low - 1] % 65536;
                return x * powMod(a, t, m) % m == y ? t : 0;
            }
        }
        return 0;
    }

    // Return how many minutes in 1..N the counter shows b.
    static long countShows(long m, long a, long b, long N) {
        long x = 1 % m, total = 0;
        for (long i = 0; i < Math.min(N, 30L); i++) {
            x = x * a % m;
            if (x == b) total++;  // viz: walk
        }
        long left = N - 30;
        if (left <= 0) return total;
        long t = firstStep(m, a, x, b);
        if (t > 0 && t <= left) {
            long length = firstStep(m, a, x, x);
            total += (left - t) / length + 1;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long m = in.nextLong(), a = in.nextLong(), b = in.nextLong(), N = in.nextLong();
        System.out.println(countShows(m, a, b, N));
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
