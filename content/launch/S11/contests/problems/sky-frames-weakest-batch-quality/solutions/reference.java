import java.io.*;
import java.util.*;

public class Main {
    // Return the largest possible smallest quality.
    static long bestWorstQuality(int k, int[] a) {
        long low = 0, high = 0;
        for (int x : a) high += x;
        high /= k;
        while (low < high) {
            long target = (low + high + 1) / 2, total = 0, peak = 0;
            int batches = 0;
            for (int x : a) {
                total += x;
                peak = Math.max(peak, x);
                if (total - peak >= target) {
                    batches++;
                    total = 0;
                    peak = 0;
                }
            }
            if (batches >= k)  // viz: test
                low = target;
            else
                high = target - 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestWorstQuality(k, a));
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
