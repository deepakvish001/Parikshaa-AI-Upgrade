import java.io.*;
import java.util.*;

public class Main {
    static long windowsWithin(int[] a, int limit) {
        int n = a.length, left = 0;
        int[] high = new int[n], low = new int[n];
        int hf = 0, hb = 0, lf = 0, lb = 0;
        long total = 0;
        for (int right = 0; right < n; right++) {
            while (hb > hf && a[high[hb - 1]] <= a[right]) hb--;
            high[hb++] = right;
            while (lb > lf && a[low[lb - 1]] >= a[right]) lb--;
            low[lb++] = right;
            while (a[high[hf]] - a[low[lf]] > limit) {
                left++;
                if (high[hf] < left) hf++;
                if (low[lf] < left) lf++;
            }
            total += right - left + 1;
        }
        return total;
    }

    static int kthSwing(int[] pulse, long k) {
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
