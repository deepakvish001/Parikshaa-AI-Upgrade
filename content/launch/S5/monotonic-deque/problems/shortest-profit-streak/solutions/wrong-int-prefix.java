import java.io.*;
import java.util.*;

public class Main {
    static int[] shortestStreak(int[] a, long k) {
        int n = a.length;
        int[] pre = new int[n + 1];  // BUG: prefix sums reach 10^10 and wrap around in an int
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
        int[] dq = new int[n + 1];
        int head = 0, tail = 0;
        dq[tail++] = 0;
        int bestLen = -1, bestStart = -1;
        for (int r = 1; r <= n; r++) {
            while (tail > head && (long) pre[r] - pre[dq[head]] >= k) {
                int l = dq[head++];
                if (bestLen == -1 || r - l < bestLen) {
                    bestLen = r - l;
                    bestStart = l + 1;
                }
            }
            while (tail > head && pre[dq[tail - 1]] >= pre[r]) tail--;
            dq[tail++] = r;
        }
        return new int[] {bestLen, bestStart};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long k = in.nextLong();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            int[] res = shortestStreak(a, k);
            if (res[0] == -1) out.append("-1\n");
            else out.append(res[0]).append(' ').append(res[1]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
