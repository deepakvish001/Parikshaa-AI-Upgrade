import java.io.*;
import java.util.*;

public class Main {
    // Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > a[j].
    static long countInversions(int[] a, int[] tmp, int lo, int hi) {
        // Base case: one coach has no pair.
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        // Leap of faith: the pairs inside each half are counted, and each half comes back sorted.
        long inv = countInversions(a, tmp, lo, mid) + countInversions(a, tmp, mid + 1, hi);
        // Pairs across the halves are counted while we merge. The total can pass 2^31 - 1: long.
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) {
                // Equal numbers are not out of order, so a tie goes left and counts nothing.
                tmp[k] = a[i];
                i++;
            } else {
                // a[j] is smaller than a[i] and than every left number after it: mid - i + 1 pairs.
                tmp[k] = a[j];
                inv += mid - i + 1;  // viz: cross
                j++;
            }
            k++;
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);  // viz: merged
        return inv;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int k = 0; k < n; k++) a[k] = in.nextInt();
        int[] tmp = new int[n];  // one buffer, made once and shared by every merge
        System.out.println(countInversions(a, tmp, 0, n - 1));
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
