import java.io.*;
import java.util.*;

public class Main {
    static long countSizes(long n, long K, long p, int e) {
        long[] top = new long[64], cap = new long[64];
        int length = 0;
        for (long x = n, y = K; x > 0; x /= p, y /= p) {
            top[length] = x % p;
            cap[length] = y % p;
            length++;
        }
        if (e >= length) return 0;
        // counts may pass 2^64 on the way; the final answer fits, so wrapping is harmless
        long[][] ways = new long[6][e + 1];
        ways[1][0] = 1;
        for (int i = 0; i < length; i++) {
            long a = top[i], h = cap[i];
            long[][] after = new long[6][e + 1];
            for (int borrow = 0; borrow < 2; borrow++) {
                for (int side = 0; side < 3; side++) {
                    long[] row = ways[borrow * 3 + side];
                    for (int out = 0; out < 2; out++) {
                        long low = out == 1 ? a - borrow + 1 : 0;
                        long high = out == 1 ? p - 1 : a - borrow;
                        if (low > high) continue;
                        long under = Math.max(0, Math.min(high, h - 1) - low + 1);  // viz: split
                        long over = Math.max(0, high - Math.max(low, h + 1) + 1);
                        long same = (low <= h && h <= high) ? 1 : 0;
                        long[] choices = {under, 0, over};
                        choices[side] += same;
                        for (int next = 0; next < 3; next++) {
                            long[] target = after[out * 3 + next];
                            for (int c = 0; c <= e; c++) target[Math.min(e, c + out)] += row[c] * choices[next];
                        }
                    }
                }
            }
            ways = after;
        }
        return ways[0][e] + ways[1][e];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long n = in.nextLong();
            long K = in.nextLong();
            long p = in.nextLong();
            int e = in.nextInt();
            System.out.println(countSizes(n, K, p, e));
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
