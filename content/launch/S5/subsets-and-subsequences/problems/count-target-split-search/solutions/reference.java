import java.io.*;
import java.util.*;

public class Main {
    static long[] out;
    static int filled;

    // Pick or skip each of a[i..end-1]; sum is the total of the items picked so far.
    // Sums can reach 2 * 10^10, so they are long.
    static void collectSums(long[] a, int i, int end, long sum) {
        // Base case: every item of this half is decided, so sum is the sum of one subset.
        if (i == end) {
            out[filled++] = sum;  // viz: leaf
            return;
        }
        collectSums(a, i + 1, end, sum + a[i]);  // pick a[i]
        collectSums(a, i + 1, end, sum);         // skip a[i]
    }

    // First index in sorted arr with arr[index] >= x (or > x when strict).
    static int bound(long[] arr, long x, boolean strict) {
        int lo = 0, hi = arr.length;
        while (lo < hi) {
            int m = (lo + hi) >>> 1;
            if (arr[m] < x || (strict && arr[m] == x)) lo = m + 1;
            else hi = m;
        }
        return lo;
    }

    static long countTarget(long[] a, long k) {
        int n = a.length;
        int mid = n / 2;
        // All 2^mid sums of the left half and all 2^(n - mid) sums of the right half.
        // The empty subset of each half is a leaf too (its sum is 0).
        out = new long[1 << mid];
        filled = 0;
        collectSums(a, 0, mid, 0);
        long[] left = out;
        out = new long[1 << (n - mid)];
        filled = 0;
        collectSums(a, mid, n, 0);
        long[] right = out;
        Arrays.sort(right);
        // Sorted left sums make the searches walk the right sums in order: cache friendly, faster.
        Arrays.sort(left);
        // The answer can be 2^40: it needs long.
        long total = 0;
        for (long s : left) {
            // A full subset = a left part + a right part. The right part must add need.
            long need = k - s;
            // Lower bound and upper bound give the whole block of right sums equal to need.
            long found = bound(right, need, true) - bound(right, need, false);
            total += found;  // viz: match
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(countTarget(a, k));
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
