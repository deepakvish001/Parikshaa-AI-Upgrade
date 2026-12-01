import java.io.*;
import java.util.*;

public class Main {
    static long bestStretch(int[] a, int k) {
        int n = a.length;
        // Walk the ring twice: index i of the long line is stop i % n. Ends up to n + k - 1 are enough.
        int m = n + k - 1;
        long[] pre = new long[m + 1];  // sums reach about 2 * 10^10: 64 bits
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
        // The deque is an int array with a head and a tail: start indices, prefix sums growing.
        int[] window = new int[m + 1];
        int head = 0, tail = 0;
        long best = Long.MIN_VALUE;
        for (int j = 1; j <= m; j++) {
            while (tail > head && pre[window[tail - 1]] >= pre[j - 1]) tail--;
            window[tail++] = j - 1;
            // A start older than j - k would make the stretch longer than k stops.
            while (window[head] < j - k) head++;
            long gain = pre[j] - pre[window[head]];  // viz: try
            if (gain > best) {
                best = gain;  // viz: better
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestStretch(a, k));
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
