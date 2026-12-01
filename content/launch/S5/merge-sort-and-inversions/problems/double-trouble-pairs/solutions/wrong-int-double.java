import java.io.*;
import java.util.*;

public class Main {
    // The values fit in an int (|a[i]| <= 2 * 10^9), so the array is int[] ...
    static long countPairs(int[] a, int[] tmp, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long cnt = countPairs(a, tmp, lo, mid) + countPairs(a, tmp, mid + 1, hi);
        int i = lo;
        for (int j = mid + 1; j <= hi; j++) {
            // Bug: 2 * a[j] is computed in int. For a[j] = 1500000000 it is 3000000000, which wraps to a
            // negative number, so a small a[i] looks bigger than it.
            while (i <= mid && a[i] <= 2 * a[j]) i++;
            cnt += mid - i + 1;
        }
        i = lo;
        int j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else tmp[k++] = a[j++];
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int k = 0; k < n; k++) a[k] = in.nextInt();
        int[] tmp = new int[n];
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
