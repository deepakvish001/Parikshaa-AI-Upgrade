import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // lo[i] and hi[i] are the smallest and the largest quality at stall i (from 0).
    static int totalBest(int n, int[] lo, int[] hi) {
        int top = 0;
        for (int h : hi) top = Math.max(top, h);
        long[] cnt = new long[top + 1];
        cnt[0] = 1;
        long total = 0;
        for (int i = 0; i < n; i++) {
            int low = lo[i], high = hi[i];
            long[] diff = new long[top + 2];
            long zero = 0;
            for (int d = 0; d <= top; d++) {
                long c = cnt[d];
                if (c == 0) continue;
                if (high <= d) {
                    zero += c * (high - low + 1);
                    continue;
                }
                if (low <= d) {
                    zero += c * (d - low + 1);
                    diff[1] += c;
                } else {
                    diff[low - d] += c;
                }
                diff[high - d + 1] -= c;
            }
            cnt[0] = zero % MOD;
            long run = 0, gain = 0;
            for (int d = 1; d <= top; d++) {
                run += diff[d];
                cnt[d] = run % MOD;
                gain += d * cnt[d];
            }
            total = (total * (high - low + 1) + gain) % MOD;  // viz: stall
        }
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] lo = new int[n], hi = new int[n];
        for (int i = 0; i < n; i++) {
            lo[i] = in.nextInt();
            hi[i] = in.nextInt();
        }
        System.out.println(totalBest(n, lo, hi));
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
