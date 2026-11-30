import java.io.*;
import java.util.*;

public class Main {
    // Java has no lower_bound. Arrays.binarySearch(a, x) returns SOME index of x when x is
    // present (not always the first copy), and -(insertion point) - 1 when it is absent. The
    // first copy needs a lower bound, so we write one: the first index with a[i] >= x.
    static int lowerBound(int[] a, int x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int x = (int) in.nval;
            int p = lowerBound(a, x);
            if (p < n && a[p] == x) {
                out.append(p).append(" YES\n");                                // viz: hit
            } else {
                out.append(p).append(" NO\n");                                 // viz: miss
            }
        }
        System.out.print(out);
    }
}
