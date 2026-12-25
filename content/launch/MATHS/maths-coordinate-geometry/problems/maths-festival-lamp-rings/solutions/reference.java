import java.io.*;
import java.util.*;

public class Main {
    // smallest integer whose square is at least s
    static long rootUp(long s) {
        long t = (long) Math.sqrt((double) s);
        while (t * t > s) t--;
        while (t * t < s) t++;
        return t;
    }

    static int upTo(long[] a, long limit) {
        int low = 0, high = a.length;
        while (low < high) {
            int mid = (low + high) >>> 1;
            if (a[mid] <= limit) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    // Return q pairs {inside, partly}.
    static int[][] lampRings(int n, int q, long cx, long cy, long[] x, long[] y, long[] r, long[] radius) {
        long[] full = new long[n];
        long[] near = new long[n];
        for (int i = 0; i < n; i++) {
            long dx = x[i] - cx, dy = y[i] - cy;
            long up = rootUp(dx * dx + dy * dy);
            full[i] = up + r[i];  // viz: lamp
            near[i] = up - r[i];
        }
        java.util.Arrays.sort(full);
        java.util.Arrays.sort(near);
        int[][] answer = new int[q][];
        for (int j = 0; j < q; j++) {
            int inside = upTo(full, radius[j]);
            answer[j] = new int[] {inside, upTo(near, radius[j]) - inside};
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        long cx = in.nextLong();
        long cy = in.nextLong();
        long[] x = new long[n];
        long[] y = new long[n];
        long[] r = new long[n];
        long[] radius = new long[q];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextLong();
            y[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        for (int j = 0; j < q; j++) radius[j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int[] pair : lampRings(n, q, cx, cy, x, y, r, radius))
            out.append(pair[0]).append(' ').append(pair[1]).append('\n');
        System.out.print(out);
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
