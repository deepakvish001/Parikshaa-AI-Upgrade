import java.io.*;
import java.util.*;

public class Main {
    // First index whose value is >= x (n if none): what C++ calls lower_bound.
    static int lowerBound(int[] a, int x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // First index whose value is > x (n if none): what C++ calls upper_bound.
    static int upperBound(int[] a, int x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] <= x) lo = mid + 1;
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
        int[] vals = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            vals[i] = (int) in.nval;
        }
        // Arrays.sort on an int[] is a fast primitive sort. Arrays.binarySearch is no help for
        // the ends: with copies it may return any of them, so we write the 2 bounds ourselves.
        Arrays.sort(vals);                                                     // viz: sorted
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int l = (int) in.nval;
            in.nextToken();
            int r = (int) in.nval;
            int lo = lowerBound(vals, l);
            int hi = upperBound(vals, r);
            out.append(hi - lo).append('\n');                                  // viz: count
        }
        System.out.print(out);
    }
}
