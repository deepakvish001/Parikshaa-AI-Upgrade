import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = (1L << 61) - 1;
    static long[] power;

    static long mul(long a, long b) {
        long high = Math.multiplyHigh(a, b), low = a * b;
        long r = (low & MOD) + ((low >>> 61) | (high << 3));
        return r >= MOD ? r - MOD : r;
    }

    static long[] prefix(String s) {
        long[] h = new long[s.length() + 1];
        for (int i = 0; i < s.length(); i++) h[i + 1] = (mul(h[i], 1000003) + s.charAt(i)) % MOD;
        return h;
    }

    static int matching(long[] h, int a, int b, int cap) {
        int low = 0, high = cap;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            long x = (h[a + mid] + MOD - mul(h[a], power[mid])) % MOD;
            long y = (h[b + mid] + MOD - mul(h[b], power[mid])) % MOD;
            if (x == y) low = mid;
            else high = mid - 1;
        }
        return low;
    }

    static long countEchoes(String s, int g) {
        int n = s.length();
        String back = new StringBuilder(s).reverse().toString();
        power = new long[n + 1];
        power[0] = 1;
        for (int i = 1; i <= n; i++) power[i] = mul(power[i - 1], 1000003);
        long[] fh = prefix(s), bh = prefix(back);
        long total = 0;
        for (int size = 1; size <= (n - g) / 2; size++) {
            int d = size + g;
            for (int p = 0; p < n - d; p += size) {
                int fcap = Math.min(size, n - d - p);
                int f1 = matching(fh, p, p + d, fcap);
                int f2 = f1 == fcap ? f1 : f1 + 1 + matching(fh, p + f1 + 1, p + d + f1 + 1, fcap - f1 - 1);
                int bcap = Math.min(p, size - 1);
                int a = n - p, b = n - p - d;
                int b1 = matching(bh, a, b, bcap);
                int b2 = b1 == bcap ? b1 : b1 + 1 + matching(bh, a + b1 + 1, b + b1 + 1, bcap - b1 - 1);
                int found = Math.max(0, b1 - Math.max(0, size - f2) + 1);
                found += Math.max(0, b2 - Math.max(b1 + 1, size - f1) + 1);
                total += found;  // viz: mark
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int g = in.nextInt();
        String s = in.next();
        System.out.println(countEchoes(s, g));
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
