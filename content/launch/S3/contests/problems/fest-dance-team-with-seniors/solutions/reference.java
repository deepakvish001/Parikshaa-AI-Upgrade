import java.io.*;
import java.util.*;

public class Main {
    // h[i] is a height, year.charAt(i) is 'S' or 'J'. Team of k with at least m seniors.
    static int smallestGap(int[] h, String year, int k, int m) {
        int n = h.length;
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = 2L * h[i] + (year.charAt(i) == 'S' ? 1 : 0);
        java.util.Arrays.sort(order);
        int[] seniors = new int[n];
        int s = 0;
        for (int i = 0; i < n; i++)
            if (order[i] % 2 == 1) seniors[s++] = i;
        int best = -1, first = 0;
        for (int low = 0; low < n; low++) {
            int right = low + k - 1;
            if (m > 0) {
                while (first < s && seniors[first] < low) first++;
                if (first + m > s) break;
                right = Math.max(right, seniors[first + m - 1]);  // viz: reach
            }
            if (right >= n) break;
            int gap = (int) (order[right] / 2 - order[low] / 2);
            if (best < 0 || gap < best) best = gap;  // viz: better
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(smallestGap(h, in.next(), k, m));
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
