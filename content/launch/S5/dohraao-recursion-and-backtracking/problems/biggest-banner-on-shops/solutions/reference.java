import java.io.*;
import java.util.*;

public class Main {
    static long[] h, w;

    // Best banner that covers both shop mid and shop mid + 1, inside lo..hi.
    static long crossBest(int lo, int mid, int hi) {
        int i = mid, j = mid + 1;
        long low = Math.min(h[i], h[j]);
        long width = w[i] + w[j];
        long best = low * width;
        while (i > lo || j < hi) {
            // Grow towards the taller next shop: the height drops as little as possible.
            if (j < hi && (i == lo || h[j + 1] >= h[i - 1])) {
                j++;
                low = Math.min(low, h[j]);
                width += w[j];
            } else {
                i--;
                low = Math.min(low, h[i]);
                width += w[i];
            }
            best = Math.max(best, low * width);
        }
        return best;
    }

    static long bestArea(int lo, int hi) {
        if (lo == hi) {
            long res = h[lo] * w[lo];  // viz: base
            return res;
        }
        int mid = (lo + hi) / 2;
        long leftBest = bestArea(lo, mid);
        long rightBest = bestArea(mid + 1, hi);
        long cross = crossBest(lo, mid, hi);
        long res = Math.max(leftBest, Math.max(rightBest, cross));  // viz: combine
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        w = new long[n];
        h = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        System.out.println(bestArea(0, n - 1));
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
