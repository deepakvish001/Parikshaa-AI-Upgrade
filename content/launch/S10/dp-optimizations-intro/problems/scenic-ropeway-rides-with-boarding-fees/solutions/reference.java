import java.io.*;
import java.util.*;

public class Main {
    // Stations are 0-indexed. h[i] is the height and f[i] the fee. Return the largest total score.
    static long scenicScore(int n, int k, int[] h, int[] f) {
        long[] best = new long[n];
        int[] up = new int[n];
        int[] down = new int[n];
        int upHead = 0, upTail = 0, downHead = 0, downTail = 0;
        for (int j = 1; j < n; j++) {
            int i = j - 1;
            while (upTail > upHead && best[up[upTail - 1]] + h[up[upTail - 1]] <= best[i] + h[i]) upTail--;
            up[upTail++] = i;
            while (downTail > downHead && best[down[downTail - 1]] - h[down[downTail - 1]] <= best[i] - h[i]) downTail--;
            down[downTail++] = i;
            if (up[upHead] < j - k) upHead++;
            if (down[downHead] < j - k) downHead++;
            best[j] = Math.max(best[up[upHead]] + h[up[upHead]] - h[j], best[down[downHead]] - h[down[downHead]] + h[j]) - f[j];  // viz: ride
        }
        return best[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] h = new int[n];
        int[] f = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        System.out.println(scenicScore(n, k, h, f));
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
