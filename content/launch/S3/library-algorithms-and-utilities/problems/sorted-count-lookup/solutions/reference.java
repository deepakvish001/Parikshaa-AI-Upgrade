import java.io.*;
import java.util.*;

public class Main {
    // Java has no lower_bound or upper_bound, and Arrays.binarySearch cannot count: among
    // equal values it returns ANY one index. So we write the 2 bounds by hand.
    // lowerBound: the first index with a[i] >= x. upperBound: the first index with a[i] > x.
    static int lowerBound(int[] a, int x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static int upperBound(int[] a, int x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        // Values are at most 10^9, so StreamTokenizer's double holds them exactly.
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (int) in.nval;
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int x = (int) in.nval;
            int lo = lowerBound(a, x);
            int hi = upperBound(a, x);
            if (hi > lo) {
                out.append(hi - lo).append('\n');                              // viz: found
            } else {
                out.append("0\n");                                             // viz: missing
            }
        }
        System.out.print(out);
    }
}
