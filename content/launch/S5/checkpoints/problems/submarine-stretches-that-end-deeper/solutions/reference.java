import java.io.*;
import java.util.*;

public class Main {
    // Return the number of stretches whose sum is below 0.
    static long sinkingStretches(int[] change) {
        int n = change.length + 1;
        long[] h = new long[n], merged = new long[n];
        for (int i = 1; i < n; i++) h[i] = h[i - 1] + change[i - 1];
        long total = 0;
        for (int width = 1; width < n; width *= 2) {
            for (int low = 0; low < n; low += 2 * width) {
                int mid = Math.min(low + width, n), high = Math.min(low + 2 * width, n);
                int i = low, j = mid, k = low;
                while (i < mid && j < high) {
                    if (h[j] < h[i]) {
                        total += mid - i;  // viz: take
                        merged[k++] = h[j++];
                    } else {
                        merged[k++] = h[i++];
                    }
                }
                while (i < mid) merged[k++] = h[i++];
                while (j < high) merged[k++] = h[j++];
            }
            long[] swap = h;
            h = merged;
            merged = swap;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] change = new int[n];
        for (int i = 0; i < n; i++) change[i] = in.nextInt();
        System.out.println(sinkingStretches(change));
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
