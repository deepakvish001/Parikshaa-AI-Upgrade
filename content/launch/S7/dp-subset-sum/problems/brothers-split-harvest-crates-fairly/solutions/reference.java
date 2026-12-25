import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest difference between the two shares.
    static int smallestGap(int n, int[] w) {
        int total = 0;
        for (int x : w) total += x;
        int half = total / 2;
        boolean[] can = new boolean[half + 1];
        can[0] = true;
        int best = 0;
        for (int x : w) {
            for (int s = half; s >= x; s--) {
                if (can[s - x]) can[s] = true;
            }
            for (best = half; !can[best]; best--) {}  // viz: crate
        }
        return total - 2 * best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(smallestGap(n, w));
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
