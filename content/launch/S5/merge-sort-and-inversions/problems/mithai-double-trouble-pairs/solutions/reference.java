import java.io.*;
import java.util.*;

public class Main {
    // Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > 2 * a[j].
    static long countPairs(long[] a, long[] tmp, int lo, int hi) {
        // Base case: one number has no pair.
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        // Leap of faith: pairs inside each half are counted, and each half comes back sorted.
        long cnt = countPairs(a, tmp, lo, mid) + countPairs(a, tmp, mid + 1, hi);
        // Pass 1, before the merge: pairs across the halves. 2 * a[j] grows with j, so the first left
        // number above it only moves right. The values are long, so 2 * a[j] (up to 4 * 10^9) is exact.
        int i = lo;
        for (int j = mid + 1; j <= hi; j++) {
            while (i <= mid && a[i] <= 2 * a[j]) i++;
            cnt += mid - i + 1;  // viz: count
        }
        // Pass 2: the ordinary merge, only to sort a[lo..hi] for the caller.
        i = lo;
        int j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else tmp[k++] = a[j++];
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);  // viz: merged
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
