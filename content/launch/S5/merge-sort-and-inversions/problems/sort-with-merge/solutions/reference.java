import java.io.*;
import java.util.*;

public class Main {
    // Sorts a[lo..hi] (both ends included) and returns the number of jumps inside it.
    static long sortCount(int[] a, int[] tmp, int lo, int hi) {
        // Base case: one number is already sorted, and it has no jumps.
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        // Leap of faith: both halves come back sorted, with their own jumps counted.
        long jumps = sortCount(a, tmp, lo, mid) + sortCount(a, tmp, mid + 1, hi);
        // Merge a[lo..mid] and a[mid+1..hi] into tmp[lo..hi].
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) {
                // A tie goes to the left half: that is not a jump.
                tmp[k] = a[i];
                i++;
            } else {
                // A right number goes first while left numbers still wait: one jump.
                tmp[k] = a[j];
                jumps++;  // viz: jump
                j++;
            }
            k++;
        }
        // Copy the leftover of whichever half is not empty (no comparisons, so no jumps).
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);  // viz: merged
        return jumps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int k = 0; k < n; k++) a[k] = in.nextInt();
        int[] tmp = new int[n];  // one buffer, made once and shared by every merge
        long jumps = sortCount(a, tmp, 0, n - 1);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(a[k]);
        }
        out.append('\n').append(jumps).append('\n');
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
