import java.io.*;
import java.util.*;

public class Main {
    // Java has no upper_bound, and Arrays.binarySearch returns ANY index of an equal key, so with
    // copies it cannot tell where the last copy is. We write upperBound: the first index whose
    // value is > key, which is also the number of values <= key.
    static int upperBound(long[] b, long key) {
        int lo = 0, hi = b.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (b[mid] <= key) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int m = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        // Costs reach 2 * 10^9 and budgets 4 * 10^9, so everything is long: a + b and t do not
        // fit in an int, and the count reaches 10^10.
        long[] A = new long[n], B = new long[m];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            A[i] = (long) in.nval;
        }
        for (int j = 0; j < m; j++) {
            in.nextToken();
            B[j] = (long) in.nval;
        }
        Arrays.sort(B);                                                        // viz: sorted
        // Sorting A is not needed for the answer, but then the keys t - a come in decreasing
        // order, the searches touch nearby parts of B one after another, and the loop is faster.
        Arrays.sort(A);
        StringBuilder out = new StringBuilder();
        for (int qi = 0; qi < q; qi++) {
            in.nextToken();
            long t = (long) in.nval;
            long total = 0;
            for (long a : A) {
                long k = upperBound(B, t - a);
                total += k;                                                    // viz: search
            }
            out.append(total).append('\n');                                    // viz: answer
        }
        System.out.print(out);
    }
}
