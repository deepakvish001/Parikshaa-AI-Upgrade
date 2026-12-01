import java.io.*;
import java.util.*;

public class Main {
    // Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > a[j].
    static long countInversions(int[] a, int[] tmp, int lo, int hi) {
        // Base case: one student has no pair.
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        // Leap of faith: pairs inside each half are counted, and each half comes back sorted.
        long inv = countInversions(a, tmp, lo, mid) + countInversions(a, tmp, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) {
                // Equal heights never need a swap, so a tie goes left and adds nothing.
                tmp[k] = a[i];
                i++;
            } else {
                // a[j] must pass every left number still waiting: mid - i + 1 swaps.
                tmp[k] = a[j];
                inv += mid - i + 1;  // viz: cross
                j++;
            }
            k++;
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
            // Shortest first: pairs with heights[i] > heights[j]. The counts can pass 2^31 - 1: long.
            long up = countInversions(heights.clone(), tmp, 0, n - 1);
            // Tallest first: pairs with heights[i] < heights[j], which are the inversions of the negated heights.
            int[] neg = new int[n];
            for (int k = 0; k < n; k++) neg[k] = -heights[k];
            long down = countInversions(neg, tmp, 0, n - 1);  // viz: answer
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
