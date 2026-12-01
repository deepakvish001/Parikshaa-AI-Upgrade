import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] c = new long[n];
        int[] t = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        // Customers in alert minutes are happy whatever Bholu does. Up to 2 * 10^14, so long.
        long base = 0;
        for (int i = 0; i < n; i++)
            if (t[i] == 0) base += c[i];
        // c[i] * t[i] is what minute i adds if the chai covers it: its customers only when it is sleepy.
        // win = rescued customers in the window of minutes i - k + 1 .. i (0-based). First window: 0 .. k - 1.
        long win = 0;
        for (int i = 0; i < k; i++) win += c[i] * t[i];
        long best = win;  // viz: first
        for (int i = k; i < n; i++) {
            // Slide by 1: minute i comes in, minute i - k goes out.
            win += c[i] * t[i] - c[i - k] * t[i - k];  // viz: slide
            if (win > best) {
                best = win;  // viz: better
            }
        }
        System.out.println(base + best);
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
