import java.io.*;
import java.util.*;

public class Main {
    // Sorts idx[lo..hi] by score (a[idx[k]]), and adds to cnt[s] the smaller scores to the right of
    // student s that are inside this part. The values never move; only the indexes do.
    static void countSmaller(int[] a, int[] idx, int[] tmp, int[] cnt, int lo, int hi) {
        // Base case: one student has nobody to the right inside this part.
        if (lo >= hi) return;
        int mid = lo + (hi - lo) / 2;
        // Leap of faith: both halves get their own counts and come back sorted by score.
        countSmaller(a, idx, tmp, cnt, lo, mid);
        countSmaller(a, idx, tmp, cnt, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[idx[i]] <= a[idx[j]]) {
                // Left student goes out. The right students already out (j - (mid + 1) of them) all have a
                // strictly smaller score (a tie would have gone left), and all of them stand to the right.
                cnt[idx[i]] += j - (mid + 1);  // viz: place
                tmp[k] = idx[i];
                i++;
            } else {
                tmp[k] = idx[j];
                j++;
            }
            k++;
        }
        while (i <= mid) {
            // Right half is used up: every right student is smaller, j - (mid + 1) = hi - mid of them.
            cnt[idx[i]] += j - (mid + 1);  // viz: place
            tmp[k++] = idx[i++];
        }
        while (j <= hi) tmp[k++] = idx[j++];
        System.arraycopy(tmp, lo, idx, lo, hi - lo + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int k = 0; k < n; k++) a[k] = in.nextInt();
        int[] idx = new int[n], tmp = new int[n], cnt = new int[n];
        for (int k = 0; k < n; k++) idx[k] = k;  // idx[k] = which student stands at place k
        countSmaller(a, idx, tmp, cnt, 0, n - 1);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(cnt[k]);
        }
        out.append('\n');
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
