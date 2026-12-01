import java.io.*;
import java.util.*;

public class Main {
    // best[i] = a[i] + max(0, max over j in i-k .. i-1 of best[j] - c*(i - j)). Since
    // best[j] - c*(i - j) = (best[j] + c*j) - c*i, the best j has the largest key best[j] + c*j:
    // a sliding window maximum, kept in an int[] deque of indices with falling keys.
    static long bestWalk(int[] a, int k, long c) {
        int n = a.length;
        long[] best = new long[n];  // totals reach 10^10 and keys 2 * 10^10: 64 bits
        int[] dq = new int[n];
        int head = 0, tail = 0;
        long ans = Long.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            while (tail > head && dq[head] < i - k) head++;  // more than k stalls back
            long carry = 0;
            if (tail > head) carry = Math.max(0L, best[dq[head]] + c * dq[head] - c * i);
            best[i] = a[i] + carry;
            ans = Math.max(ans, best[i]);  // viz: stall
            long key = best[i] + c * i;
            while (tail > head && best[dq[tail - 1]] + c * dq[tail - 1] <= key) tail--;  // never better again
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
