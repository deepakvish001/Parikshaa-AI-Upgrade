import java.io.*;
import java.util.*;

public class Main {
    static long bestWalk(int[] a, int k, long c) {
        int n = a.length;
        long[] best = new long[n];
        int[] dq = new int[n];
        int head = 0, tail = 0;
        long ans = Long.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            while (tail > head && dq[head] < i - k) head++;
            long carry = 0;
            if (tail > head) carry = Math.max(0L, best[dq[head]] - c * (i - dq[head]));
            best[i] = a[i] + carry;
            ans = Math.max(ans, best[i]);
            // BUG: orders the deque by best[j] alone. The walking cost makes an older stall pay more,
            // so the stall with the largest best[j] is not always the one with the largest best[j] - c*(i - j)
            while (tail > head && best[dq[tail - 1]] <= best[i]) tail--;
            dq[tail++] = i;
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long c = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestWalk(a, k, c));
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
