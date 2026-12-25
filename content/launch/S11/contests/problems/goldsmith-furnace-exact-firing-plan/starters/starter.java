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
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
