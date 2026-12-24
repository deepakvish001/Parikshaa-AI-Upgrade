import java.io.*;
import java.util.*;

public class Main {
    // The largest total of bricks with strictly rising heat.
    static long mostBricks(int n, int[] h, int[] b) {
        long[] best = new long[n];
        long top = 0;
        for (int i = 0; i < n; i++) {
            best[i] = b[i];
            for (int j = 0; j < i; j++)
                if (h[j] < h[i] && best[j] + b[i] > best[i])
                    best[i] = best[j] + b[i];  // viz: add
            top = Math.max(top, best[i]);
        }
        return top;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        System.out.println(mostBricks(n, h, b));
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
