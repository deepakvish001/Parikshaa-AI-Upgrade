import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the middle item as the pivot, moved to the end, then a two-way split (< pivot left).
    // The middle pivot is perfect on sorted and reversed bundles. But on all-equal sheets nothing is
    // smaller than the pivot, so it lands at lo and each call removes one item: about
    // 5 * 10^9 comparisons for n = 100000. On a rising-then-falling bundle the middle item is the
    // largest, and the same thing happens from the other end.
    static void quickSortMiddle(int[] a, int lo, int hi) {
        if (lo >= hi) return;
        int mid = lo + (hi - lo) / 2;
        int t = a[mid]; a[mid] = a[hi]; a[hi] = t;
        int pivot = a[hi];
        int i = lo;
        for (int j = lo; j < hi; j++) {
            if (a[j] < pivot) {
                t = a[i]; a[i] = a[j]; a[j] = t;
                i++;
            }
        }
        t = a[i]; a[i] = a[hi]; a[hi] = t;
        quickSortMiddle(a, lo, i - 1);
        quickSortMiddle(a, i + 1, hi);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            a[i] = (int) st.nval;
        }
        quickSortMiddle(a, 0, n - 1);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}
