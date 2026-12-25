import java.io.*;
import java.util.*;

public class Main {
    static long arrived(long t, long a, long s, long r) {
        long cycle = s * a + r;
        return t / cycle * s + Math.min(s, t % cycle / a);
    }

    // a, s, r hold n numbers. Return {minute, porter}, porters counted from 1.
    static long[] kthSack(int n, long k, int[] a, int[] s, int[] r) {
        long lo = 1, hi = Long.MAX_VALUE;
        for (int i = 0; i < n; i++) hi = Math.min(hi, k * a[i] + (k - 1) / s[i] * r[i]);
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long total = 0;
            for (int i = 0; i < n && total < k; i++) total += arrived(mid, a[i], s[i], r[i]);
            if (total >= k) hi = mid;  // viz: test
            else lo = mid + 1;
        }
        long need = k;
        for (int i = 0; i < n; i++) need -= arrived(lo - 1, a[i], s[i], r[i]);
        for (int i = 0; i < n; i++) {
            if (arrived(lo, a[i], s[i], r[i]) > arrived(lo - 1, a[i], s[i], r[i])) {
                need--;
                if (need == 0) return new long[] {lo, i + 1};
            }
        }
        return new long[] {lo, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[n], s = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            s[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        long[] answer = kthSack(n, k, a, s, r);
        System.out.println(answer[0] + " " + answer[1]);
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
