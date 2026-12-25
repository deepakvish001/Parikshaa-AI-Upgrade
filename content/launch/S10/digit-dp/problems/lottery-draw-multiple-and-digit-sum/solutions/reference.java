import java.io.*;
import java.util.*;

public class Main {
    // Tickets 1..n that are divisible by k and have digit sum s.
    static long countWinners(long n, long k, int s) {
        long block = 1;
        for (int i = 0; i < Long.toString(n).length() / 2; i++) block *= 10;
        long top = n / block, rest = n % block;
        int size = (int) Math.max(block, top + 1);
        int[] digits = new int[size];
        for (int i = 1; i < size; i++) digits[i] = digits[i / 10] + i % 10;
        long[] keys = new long[(int) block];
        for (int lo = 0; lo < block; lo++) keys[lo] = digits[lo] * k + lo % k;
        Arrays.sort(keys);
        long total = 0;
        for (int hi = 0; hi < top; hi++) {
            int want = s - digits[hi];
            if (want >= 0) {
                long key = want * k + (k - hi * block % k) % k;
                total += below(keys, key + 1) - below(keys, key);  // viz: high
            }
        }
        int want = s - digits[(int) top];
        for (int lo = 0; lo <= rest; lo++)
            if (digits[lo] == want && (top * block + lo) % k == 0) total++;
        return total;
    }
    static int below(long[] keys, long key) {
        int a = 0, b = keys.length;
        while (a < b) {
            int m = (a + b) >>> 1;
            if (keys[m] < key) a = m + 1;
            else b = m;
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long k = in.nextLong();
        int s = in.nextInt();
        System.out.println(countWinners(n, k, s));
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
