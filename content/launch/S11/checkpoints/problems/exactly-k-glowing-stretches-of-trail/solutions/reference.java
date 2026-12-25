import java.io.*;
import java.util.*;

public class Main {
    // v[0] is enclosure 1. Return the largest sum, or Long.MIN_VALUE if k stretches do not fit.
    static long bestGlow(int[] v, int k, int a, int b) {
        int n = v.length;
        if ((long) k * (a + 1) - 1 > n) return Long.MIN_VALUE;
        final long step = 1 << 17;
        long[] pre = new long[n + 1], best = new long[n + 1], value = new long[n + 1];
        long sumAbs = 0;
        for (int i = 0; i < n; i++) {
            pre[i + 1] = pre[i] + v[i] * step;
            sumAbs += Math.abs(v[i]);
        }
        int[] window = new int[n + 1];
        long low = -sumAbs - 1, high = sumAbs + 1, answer = 0;
        while (low <= high) {
            long mid = (low + high) >> 1;
            long cost = mid * step - 1;  // viz: price
            int front = 0, back = 0;
            Arrays.fill(best, 0);
            for (int i = a; i <= n; i++) {
                int j = i - a;
                value[j] = (j > 0 ? best[j - 1] : 0) - pre[j];
                while (back > front && value[window[back - 1]] <= value[j]) back--;
                window[back++] = j;
                if (window[front] < i - b) front++;
                best[i] = Math.max(best[i - 1], value[window[front]] + pre[i] - cost);
            }
            long used = Math.floorMod(best[n], step);
            long total = (best[n] - used) / step;
            if (used >= k) {
                answer = total + mid * k;
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        long answer = bestGlow(v, k, a, b);
        System.out.println(answer == Long.MIN_VALUE ? "IMPOSSIBLE" : Long.toString(answer));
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
