import java.io.*;
import java.util.*;

public class Main {
    static int[] h, w;

    // Wrong: heights and widths are ints, and low * width is computed in int before it is
    // stored in a long, so a banner of 10^9 cm by 30000 m wraps around.
    static long crossBest(int lo, int mid, int hi) {
        int i = mid, j = mid + 1;
        int low = Math.min(h[i], h[j]);
        int width = w[i] + w[j];
        long best = low * width;
        while (i > lo || j < hi) {
            if (j < hi && (i == lo || h[j + 1] >= h[i - 1])) {
                j++;
                low = Math.min(low, h[j]);
                width += w[j];
            } else {
                i--;
                low = Math.min(low, h[i]);
                width += w[i];
            }
            long area = low * width;
            best = Math.max(best, area);
        }
        return best;
    }

    static long bestArea(int lo, int hi) {
        if (lo == hi) return h[lo] * w[lo];
        int mid = (lo + hi) / 2;
        return Math.max(Math.max(bestArea(lo, mid), bestArea(mid + 1, hi)), crossBest(lo, mid, hi));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        w = new int[n];
        h = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(bestArea(0, n - 1));
    }
}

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
