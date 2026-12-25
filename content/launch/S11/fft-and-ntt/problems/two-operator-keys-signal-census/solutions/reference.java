import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static void ntt(int[] a, boolean inverse) {
        int n = a.length;
        int[] w = new int[n];
        for (int h = 1; h < n; h *= 2) {
            long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
            if (inverse) step = power(step, MOD - 2);
            for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = (int) cur;
        }
        for (int k = 1; k < n; k *= 2) {
            int h = inverse ? k : n / (2 * k);
            for (int s = 0; s < n; s += 2 * h)
                for (int j = 0; j < h; j++) {
                    int u = a[s + j], v = a[s + j + h];
                    if (inverse) v = (int) ((long) v * w[h + j] % MOD);
                    int sum = u + v >= MOD ? u + v - MOD : u + v;
                    int dif = u - v < 0 ? u - v + MOD : u - v;
                    a[s + j] = sum;
                    a[s + j + h] = inverse ? dif : (int) ((long) dif * w[h + j] % MOD);
                }
        }
    }

    static int[] multiply(int[] a, int[] b) {
        int size = a.length + b.length - 1, n = 1;
        while (n < size) n *= 2;
        int[] x = Arrays.copyOf(a, n), y = Arrays.copyOf(b, n);
        ntt(x, false);
        ntt(y, false);
        long scale = power(n, MOD - 2);
        for (int i = 0; i < n; i++) x[i] = (int) ((long) x[i] * y[i] % MOD * scale % MOD);
        ntt(x, true);
        return Arrays.copyOf(x, size);
    }

    static long modPow(long b, int e, int p) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % p)
            if ((e & 1) == 1) r = r * b % p;
        return r;
    }

    // p is prime. Return the number of pairs i < j for every signal 0..p-1, modulo MOD.
    static int[] signalCounts(int p, int[] keys) {
        int[] cnt = new int[p];
        for (int key : keys) cnt[key]++;
        List<Integer> factors = new ArrayList<>();
        for (int rest = p - 1, q = 2; rest > 1; q++)
            if (rest % q == 0) {
                factors.add(q);
                while (rest % q == 0) rest /= q;
            }
        int g = 1;
        while (true) {
            boolean good = true;
            for (int f : factors)
                if (modPow(g, (p - 1) / f, p) == 1) good = false;
            if (good) break;
            g++;
        }
        int[] byLog = new int[p - 1];
        for (int e = 0, x = 1; e < p - 1; e++, x = (int) ((long) x * g % p)) byLog[e] = cnt[x];
        int[] product = Arrays.copyOf(multiply(byLog, byLog), 2 * p - 2);
        long[] same = new long[p];
        for (int v = 1; v < p; v++) same[(int) ((long) v * v % p)] += cnt[v];
        int[] result = new int[p];
        long half = (MOD + 1) / 2;
        for (int e = 0, x = 1; e < p - 1; e++, x = (int) ((long) x * g % p)) {
            long ordered = (long) product[e] + product[e + p - 1];
            result[x] = (int) ((ordered - same[x] + MOD) % MOD * half % MOD);  // viz: signal
        }
        long zeros = cnt[0], n = keys.length;
        result[0] = (int) ((zeros * (zeros - 1) / 2 + zeros * (n - zeros)) % MOD);
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt(), n = in.nextInt();
        int[] keys = new int[n];
        for (int i = 0; i < n; i++) keys[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int x : signalCounts(p, keys)) text.append(x).append(' ');
        System.out.println(text.toString().trim());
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
