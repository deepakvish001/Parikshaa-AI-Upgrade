import java.io.*;
import java.util.*;

public class Main {
    // Bug: the count is an int. A line of 10^5 students in reverse order needs 4999950000 swaps,
    // more than 2147483647, so the count wraps around.
    static int countInversions(int[] a, int[] tmp, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        int inv = countInversions(a, tmp, lo, mid) + countInversions(a, tmp, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else { inv += mid - i + 1; tmp[k++] = a[j++]; }
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);
        return inv;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] heights = new int[n];
            for (int k = 0; k < n; k++) heights[k] = in.nextInt();
            int[] tmp = new int[n];
            int up = countInversions(heights.clone(), tmp, 0, n - 1);
            int[] neg = new int[n];
            for (int k = 0; k < n; k++) neg[k] = -heights[k];
            int down = countInversions(neg, tmp, 0, n - 1);
            out.append(up).append(' ').append(down).append('\n');
        }
        System.out.print(out);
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
