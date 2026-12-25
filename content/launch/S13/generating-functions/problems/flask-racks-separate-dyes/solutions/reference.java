import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static void ntt(long[] a, boolean back) {
        int n = a.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j ^= bit;
            if (i < j) {
                long t = a[i];
                a[i] = a[j];
                a[j] = t;
            }
        }
        long[] root = new long[Math.max(1, n / 2)];
        for (int len = 2; len <= n; len <<= 1) {
            int half = len / 2;
            long w = power(3, (MOD - 1) / len);
            if (back) w = power(w, MOD - 2);
            root[0] = 1;
            for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
            for (int s = 0; s < n; s += len)
                for (int i = 0; i < half; i++) {
                    long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                    a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                    a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
                }
        }
        if (back) {
            long f = power(n, MOD - 2);
            for (int i = 0; i < n; i++) a[i] = a[i] * f % MOD;
        }
    }

    static long[] multiply(long[] a, long[] b, int keep) {
        int n = 1, need = a.length + b.length - 1;
        while (n < need) n <<= 1;
        long[] x = Arrays.copyOf(a, n), y = Arrays.copyOf(b, n);
        ntt(x, false);
        ntt(y, false);
        for (int i = 0; i < n; i++) x[i] = x[i] * y[i] % MOD;
        ntt(x, true);
        return Arrays.copyOf(x, keep);
    }

    static long[] back;
    static int[] start;

    // The numbers of allowed splits of one rack into 1, 2, ..., a groups. back[i] is 1 / i!.
    static long[] splits(int sort, int a) {
        long[] ways = new long[a + 1], sign = new long[a + 1];
        for (int x = 0; x <= a; x++) {
            long y = (x + MOD - 1) % MOD;
            long all = sort == 1 ? x * power(y, a - 1) : power(y, a) + (a % 2 == 0 ? y : MOD - y);
            ways[x] = all % MOD * back[x] % MOD;
            sign[x] = x % 2 == 0 ? back[x] : MOD - back[x];
        }
        return Arrays.copyOfRange(multiply(ways, sign, a + 1), 1, a + 1);
    }

    // The product over the racks l..r-1; start[i] is the number of flasks before rack i.
    static long[] product(int[] sort, int l, int r) {
        if (start[r] - start[l] == r - l) return new long[] {1};  // only single flasks
        if (r - l == 1) return splits(sort[l], start[r] - start[l]);
        int half = (start[l] + start[r]) / 2, mid = l + 1;
        while (mid < r - 1 && start[mid] < half) mid++;
        long[] a = product(sort, l, mid), b = product(sort, mid, r);
        if (a.length == 1) return b;
        if (b.length == 1) return a;
        return multiply(a, b, a.length + b.length - 1);
    }

    // Rack i has the sort sort[i] and size[i] flasks. Return the number of ways.
    static long countPlans(long k, int[] sort, int[] size) {
        int m = sort.length;
        start = new int[m + 1];
        for (int i = 0; i < m; i++) start[i + 1] = start[i] + size[i];
        int flasks = start[m];
        back = new long[flasks + 1];
        back[0] = 1;
        for (int i = 1; i <= flasks; i++) back[i] = back[i - 1] * i % MOD;
        back[flasks] = power(back[flasks], MOD - 2);
        for (int i = flasks; i > 0; i--) back[i - 1] = back[i] * i % MOD;
        long[] groups = product(sort, 0, m);  // groups[i] belongs to i + m groups
        long dyes = 1, answer = 0;
        k %= MOD;
        for (int i = 0; i + 1 < m; i++) dyes = dyes * ((k - i + MOD) % MOD) % MOD;
        for (int i = 0; i < groups.length; i++) {
            dyes = dyes * ((k - (i + m) + 1 + MOD) % MOD) % MOD;
            answer = (answer + groups[i] * dyes) % MOD;  // viz: dye
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long k = in.nextLong();
        int[] sort = new int[m], size = new int[m];
        for (int i = 0; i < m; i++) {
            sort[i] = in.nextInt();
            size[i] = in.nextInt();
        }
        System.out.println(countPlans(k, sort, size));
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
