import java.io.*;
import java.util.*;

public class Main {
    // Return the largest number of boxes.
    static int mostBoxes(long d, int[] w) {
        int n = w.length;
        long[] left = new long[n + 1];
        long[] right = new long[n + 1];
        for (int i = 0; i < n; i++) {
            left[i + 1] = left[i] + w[i];
            right[i + 1] = right[i] + w[n - 1 - i];
        }
        int best = 0, j = 0;
        for (int i = 0; i <= n; i++) {
            while (j < n && right[j + 1] <= left[i] + d) j++;
            int take = Math.min(j, n - i);
            if (right[take] >= left[i] - d) {  // viz: meena
                best = Math.max(best, i + take);
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(mostBoxes(d, w));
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
