import java.io.*;
import java.util.*;

public class Main {
    static int half(long[] a) {
        return a[1] < 0 || (a[1] == 0 && a[0] < 0) ? 1 : 0;
    }

    static int order(long[] a, long[] b) {
        if (half(a) != half(b)) return half(a) - half(b);
        return Long.signum(a[1] * b[0] - a[0] * b[1]);
    }

    static long bestTwoBeams(long[][] planes) {
        Arrays.sort(planes, Main::order);
        long[][] rays = new long[planes.length][];
        int k = 0, r = 0;
        for (long[] p : planes) {
            if (k > 0 && order(rays[k - 1], p) == 0) rays[k - 1][2] += p[2];
            else rays[k++] = p.clone();
        }
        int[] reach = new int[2 * k];
        for (int i = 0; i < 2 * k; i++) {
            r = Math.max(r, i);
            long[] u = rays[i % k];
            while (r + 1 < i + k) {
                long[] v = rays[(r + 1) % k];
                if (u[0] * v[1] - u[1] * v[0] < 0 || u[0] * v[0] + u[1] * v[1] < 0) break;
                r++;
            }
            reach[i] = r;
        }
        long[] before = new long[3 * k + 1], weight = new long[2 * k];
        for (int i = 0; i < 3 * k; i++) before[i + 1] = before[i] + rays[i % k][2];
        for (int i = 0; i < 2 * k; i++) weight[i] = before[reach[i] + 1] - before[i];
        int[] window = new int[2 * k];
        int head = 0, tail = 0, pushed = 0, cut = 0;
        long best = 0;
        for (int i = 0; i < k; i++) {
            int start = reach[i] + 1, end = i + k - 1;
            long second = 0;
            if (start <= end) {
                cut = Math.max(cut, start);
                while (cut <= end && reach[cut] <= end) cut++;
                pushed = Math.max(pushed, start);
                for (; pushed < cut; pushed++) {
                    while (tail > head && weight[window[tail - 1]] <= weight[pushed]) tail--;
                    window[tail++] = pushed;
                }
                while (tail > head && window[head] < start) head++;
                if (tail > head) second = weight[window[head]];
                if (cut <= end) second = Math.max(second, before[end + 1] - before[cut]);
            }
            best = Math.max(best, weight[i] + second);  // viz: beam
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] planes = new long[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) planes[i][j] = in.nextLong();
        System.out.println(bestTwoBeams(planes));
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
