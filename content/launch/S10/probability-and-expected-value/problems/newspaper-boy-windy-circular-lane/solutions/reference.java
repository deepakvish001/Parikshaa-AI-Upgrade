import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long inverse(long x) {
        long a = x % MOD, b = MOD, u = 1, v = 0;
        while (b != 0) {
            long q = a / b;
            long t = a - q * b;
            a = b;
            b = t;
            t = u - q * v;
            u = v;
            v = t;
        }
        return (u % MOD + MOD) % MOD;
    }

    // Return the expected number of minutes modulo 998244353.
    static long deliveryTime(int length, int start, int p, int[] houses) {
        long ratio = (100 - p) * inverse(p) % MOD;
        long drift = 100 * inverse(2 * p - 100 + MOD) % MOD;
        long[] power = new long[length + 1];
        power[0] = 1;
        for (int d = 1; d <= length; d++) power[d] = power[d - 1] * ratio % MOD;
        int[] all = java.util.Arrays.copyOf(houses, houses.length + 1);
        all[houses.length] = start;
        java.util.Arrays.sort(all);
        int k = 0;
        for (int i = 0; i < all.length; i++)
            if (k == 0 || all[i] != all[k - 1]) all[k++] = all[i];
        long[] left = new long[k];
        long[] right = new long[k];
        for (int size = k - 1; size >= 1; size--) {
            long[] newLeft = new long[k];
            long[] newRight = new long[k];
            for (int i = 0; i < k; i++) {
                int prev = (i + k - 1) % k, j = (i + size - 1) % k;
                long span = (all[j] - all[i] + length) % length;
                long before = (all[i] - all[prev] + length) % length;
                long after = (all[(j + 1) % k] - all[j] + length) % length;
                long whole = before + span + after;
                long inv = inverse(1 - power[(int) whole] + MOD);
                long goLeft = left[prev], goRight = right[i];
                long a = before;
                long front = (1 - power[(int) a] + MOD) * inv % MOD;
                newLeft[i] = ((whole * front - a + MOD) % MOD * drift + goLeft + front * (goRight - goLeft + MOD)) % MOD;  // viz: arc
                a = before + span;
                front = (1 - power[(int) a] + MOD) * inv % MOD;
                newRight[i] = ((whole * front - a + MOD) % MOD * drift + goLeft + front * (goRight - goLeft + MOD)) % MOD;
            }
            left = newLeft;
            right = newRight;
        }
        return left[java.util.Arrays.binarySearch(all, 0, k, start)];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int length = in.nextInt();
        int start = in.nextInt();
        int p = in.nextInt();
        int m = in.nextInt();
        int[] houses = new int[m];
        for (int i = 0; i < m; i++) houses[i] = in.nextInt();
        System.out.println(deliveryTime(length, start, p, houses));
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
