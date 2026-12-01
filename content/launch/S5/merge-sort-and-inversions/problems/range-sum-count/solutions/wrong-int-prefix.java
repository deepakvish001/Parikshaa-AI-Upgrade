import java.io.*;
import java.util.*;

public class Main {
    static int[] tmp;  // one shared buffer for every merge

    // Sort p[lo..hi] and return the pairs i < j inside it with L <= p[j] - p[i] <= R.
    static long sortCount(int[] p, int lo, int hi, long L, long R) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long total = sortCount(p, lo, mid, L, R) + sortCount(p, mid + 1, hi, L, R);
        // Cross pairs: i in the left half, j in the right half. Both halves are sorted now.
        // For p[j], the good p[i] are the left items in [p[j] - R, p[j] - L]: a window that only moves right.
        int first = lo;  // first left index with p[i] >= p[j] - R
        int past = lo;   // first left index with p[i] > p[j] - L
        for (int j = mid + 1; j <= hi; j++) {
            while (first <= mid && p[first] < p[j] - R) first++;
            while (past <= mid && p[past] <= p[j] - L) past++;
            total += past - first;  // viz: window
        }
        // The usual merge of the two sorted halves, through the shared buffer.
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (p[i] <= p[j]) tmp[k++] = p[i++];
            else tmp[k++] = p[j++];
        }
        while (i <= mid) tmp[k++] = p[i++];
        while (j <= hi) tmp[k++] = p[j++];
        for (k = lo; k <= hi; k++) p[k] = tmp[k];  // viz: merged
        return total;
    }

    static long countRangeSums(long[] a, long L, long R) {
        int n = a.length;
        // Mistake: the prefix sums are kept in int. Past 2147483647 they wrap around to negative numbers.
        int[] p = new int[n + 1];
        for (int r = 0; r < n; r++) p[r + 1] = p[r] + (int) a[r];
        tmp = new int[n + 1];
        return sortCount(p, 0, n, L, R);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong(), R = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(countRangeSums(a, L, R));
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
