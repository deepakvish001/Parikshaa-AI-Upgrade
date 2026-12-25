import java.io.*;
import java.util.*;

public class Main {
    static int bestRate(int n, int[] w, int[] t) {
        int low = 0, high = 1000000;
        while (low < high) {
            int mid = low + (high - low + 1) / 2;
            long carried = 100L * w[0] - (long) mid * t[0];
            long left = n > 1 ? 0 : carried;
            for (int i = 1; i < n; i++) {
                long score = 100L * w[i] - (long) mid * t[i];
                long before = carried;
                carried = Math.max(carried, left) + score;
                left = before;
            }
            long best = Math.max(carried, left);
            if (best >= 0) low = mid;  // viz: test
            else high = mid - 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n], t = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(bestRate(n, w, t));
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
