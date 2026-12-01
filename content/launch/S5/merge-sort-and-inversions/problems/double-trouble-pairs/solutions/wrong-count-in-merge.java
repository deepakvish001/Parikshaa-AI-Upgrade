import java.io.*;
import java.util.*;

public class Main {
    static long countPairs(long[] a, long[] tmp, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long cnt = countPairs(a, tmp, lo, mid) + countPairs(a, tmp, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        int p = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else {
                // Bug: counts only for right numbers that go first in the merge, with a pointer that starts at
                // the merge pointer i. "a[i] > 2 * a[j] means a[i] > a[j]" is true only for a[j] >= 0: for
                // a[j] = -2, a left -3 is smaller than a[j] (already merged away) but still above 2 * a[j] = -4.
                p = Math.max(p, i);
                while (p <= mid && a[p] <= 2 * a[j]) p++;
                cnt += mid - p + 1;
                tmp[k++] = a[j++];
            }
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = in.nextLong();
        long[] tmp = new long[n];
        System.out.println(countPairs(a, tmp, 0, n - 1));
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
