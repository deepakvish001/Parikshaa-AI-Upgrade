import java.io.*;
import java.util.*;

public class Main {
    static long[] tmp;  // one shared buffer for every merge

    // Sort a[lo..hi] and return the pairs i < j inside it with a[i] - a[j] > k.
    static long sortCount(long[] a, int lo, int hi, long k) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long total = sortCount(a, lo, mid, k) + sortCount(a, mid + 1, hi, k);
        // Cross pairs: i in the left half, j in the right half. Both halves are sorted now.
        // a[i] - a[j] > k means a[i] > a[j] + k: for a[j], the good left items are a[p..mid].
        // a[j] + k can reach 3 * 10^9 in size, so it is computed in long.
        int p = lo;  // first left index with a[p] > a[j] + k
        for (int j = mid + 1; j <= hi; j++) {
            while (p <= mid && a[p] <= a[j] + k) p++;
            total += mid - p + 1;  // viz: count
        }
        // The usual merge of the two sorted halves, through the shared buffer.
        int i = lo, j = mid + 1, w = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[w++] = a[i++];
            else tmp[w++] = a[j++];
        }
        while (i <= mid) tmp[w++] = a[i++];
        while (j <= hi) tmp[w++] = a[j++];
        for (w = lo; w <= hi; w++) a[w] = tmp[w];  // viz: merged
        return total;
    }

    static long countDropPairs(long[] a, long k) {
        long[] b = a.clone();  // works on a copy: the caller's array stays as it is
        tmp = new long[b.length];
        return sortCount(b, 0, b.length - 1, k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(countDropPairs(a, k));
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
