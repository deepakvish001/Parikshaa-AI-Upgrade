import java.io.*;
import java.util.*;

public class Main {
    // Mistake: the prefix sums are int. Along the doubled ring they reach about 2 * 10^10 and wrap,
    // so the differences of wrapped sums can be wrong.
    static long bestStretch(int[] a, int k) {
        int n = a.length;
        int m = n + k - 1;
        int[] pre = new int[m + 1];
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
        int[] window = new int[m + 1];
        int head = 0, tail = 0;
        long best = Long.MIN_VALUE;
        for (int j = 1; j <= m; j++) {
            while (tail > head && pre[window[tail - 1]] >= pre[j - 1]) tail--;
            window[tail++] = j - 1;
            while (window[head] < j - k) head++;
            long gain = pre[j] - pre[window[head]];
            if (gain > best) best = gain;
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
