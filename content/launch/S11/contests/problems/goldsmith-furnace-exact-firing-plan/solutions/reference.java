import java.io.*;
import java.util.*;

public class Main {
    static final long UNIT = 1 << 16;
    static long[] prefix, best, key;
    static int[] window;

    static long run(long price, int lo, int hi, int c) {
        int n = best.length - 1;
        long bonus = 1 - price * UNIT;
        int head = 0, tail = 0;
        for (int i = 1; i <= n; i++) {
            long top = best[i - 1];
            int s = i - lo;
            if (s >= 0) {
                key[s] = best[s > c ? s - c : 0] - prefix[s];
                while (tail > head && key[window[tail - 1]] <= key[s]) tail--;
                window[tail++] = s;
            }
            if (tail > head && window[head] < i - hi) head++;
            if (tail > head) top = Math.max(top, key[window[head]] + prefix[i] + bonus);
            best[i] = top;
        }
        return best[n];
    }

    // Return the largest total of exactly k firings. It is called only when they fit.
    static long bestFirings(int[] v, int k, int lo, int hi, int c) {
        int n = v.length;
        prefix = new long[n + 1];
        best = new long[n + 1];
        key = new long[n + 1];
        window = new int[n + 1];
        long limit = 1;
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + v[i] * UNIT;
            limit += Math.abs(v[i]);
        }
        long low = -limit, high = limit;
        while (low < high) {
            long mid = low + (high - low + 1) / 2;
            long used = run(mid, lo, hi, c) & (UNIT - 1);  // viz: price
            if (used >= k) low = mid;
            else high = mid - 1;
        }
        long last = run(low, lo, hi, c);
        return (last - (last & (UNIT - 1))) / UNIT + low * k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), lo = in.nextInt(), hi = in.nextInt(), c = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        if ((long) k * lo + (long) (k - 1) * c > n) System.out.println("impossible");
        else System.out.println(bestFirings(v, k, lo, hi, c));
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
