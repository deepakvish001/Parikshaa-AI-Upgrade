import java.io.*;
import java.util.*;

public class Main {
    static long total(long[] base, long m, long t) {
        long sum = 0;
        for (int i = 0; i < base.length; i++) sum += (base[i] + (i % 2 == 1 ? m - t : t)) % m;
        return sum;
    }

    static long fewestPresses(int n, long m, long[] d) {
        long[] want = new long[n], base = new long[n];
        for (int i = 0; i < n; i++) want[i] = (m - d[i]) % m;
        for (int i = 1; i < n; i++) base[i] = (want[i] - base[i - 1] + m) % m;  // viz: chain
        if (n % 2 == 1) {
            long k = (want[0] - base[n - 1] + m) % m;  // viz: close
            if (m % 2 == 1) return total(base, m, k % 2 == 1 ? (k + m) / 2 : k / 2);
            if (k % 2 == 1) return -1;
            return Math.min(total(base, m, k / 2), total(base, m, k / 2 + m / 2));  // viz: done
        }
        if (base[n - 1] != want[0]) return -1;
        int half = n / 2, below = 0;
        long[] up = new long[half], down = new long[half];
        long start = 0;
        for (int i = 0; i < n; i++) {
            (i % 2 == 1 ? down : up)[i / 2] = base[i];
            start += base[i];
        }
        Arrays.sort(up);
        Arrays.sort(down);
        long best = start;
        for (int j = half - 1; j >= 0 && up[j] != 0; j--) {
            long t = m - up[j];
            while (below < half && down[below] < t) below++;
            if (j == 0 || up[j - 1] != up[j]) best = Math.min(best, start - m * (half - j) + m * below);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long m = in.nextLong();
        long[] d = new long[n];
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        System.out.println(fewestPresses(n, m, d));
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
