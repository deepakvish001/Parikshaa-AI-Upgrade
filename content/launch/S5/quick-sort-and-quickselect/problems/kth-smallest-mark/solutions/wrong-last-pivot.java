import java.io.*;
import java.util.*;

public class Main {
    // Wrong: quickselect that always takes the LAST mark of the range as the pivot. On random
    // marks it is fast, but on sorted marks the pivot is always the largest one, each round
    // removes one mark, and one question costs about n^2 / 2 comparisons: 2.45 * 10^9 for n = 7 * 10^4.
    static int kthSmallest(int[] a, int k) {
        int idx = k - 1, lo = 0, hi = a.length - 1;
        while (lo < hi) {
            int pivot = a[hi], i = lo;
            for (int j = lo; j < hi; j++) {
                if (a[j] < pivot) { int t = a[i]; a[i] = a[j]; a[j] = t; i++; }
            }
            int t = a[i]; a[i] = a[hi]; a[hi] = t;
            if (i == idx) return a[i];
            if (idx < i) hi = i - 1;
            else lo = i + 1;
        }
        return a[idx];
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken();
        int n = (int) st.nval;
        st.nextToken();
        int q = (int) st.nval;
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) { st.nextToken(); marks[i] = (int) st.nval; }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            st.nextToken();
            int k = (int) st.nval;
            out.append(kthSmallest(marks.clone(), k)).append('\n');
        }
        System.out.print(out);
    }
}
