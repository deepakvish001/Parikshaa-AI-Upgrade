import java.io.*;
import java.util.*;

public class Main {
    // come and go are 0-indexed. Return {low, high} with indexes counted from 1, or null.
    static int[][] possibleReadings(int n, long a, long b, long[] come, long[] go) {
        for (int i = 0; i < n; i++)
            if (go[i] - come[i] < a || go[i] - come[i] > b) return null;
        int[] right = new int[n], left = new int[n];
        right[n - 1] = n - 1;
        for (int i = n - 2; i >= 0; i--)
            right[i] = go[i] - come[i + 1] >= a ? right[i + 1] : i;  // viz: right
        for (int i = 1; i < n; i++)
            left[i] = go[i] - come[i - 1] <= b ? left[i - 1] : i;
        int[] low = new int[n], high = new int[n];
        for (int i = 0; i < n; i++) {
            int first = below(go, come[i] + a);
            int last = below(go, come[i] + b + 1) - 1;
            low[i] = Math.max(left[i], first) + 1;
            high[i] = Math.min(right[i], last) + 1;  // viz: ans
        }
        return new int[][] {low, high};
    }
    static int below(long[] go, long x) {
        int lo = 0, hi = go.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (go[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long a = in.nextLong(), b = in.nextLong();
        long[] come = new long[n], go = new long[n];
        for (int i = 0; i < n; i++) come[i] = in.nextLong();
        for (int i = 0; i < n; i++) go[i] = in.nextLong();
        int[][] result = possibleReadings(n, a, b, come, go);
        if (result == null) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < n; i++) out.append(result[0][i]).append(' ').append(result[1][i]).append('\n');
            System.out.print(out);
        }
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
