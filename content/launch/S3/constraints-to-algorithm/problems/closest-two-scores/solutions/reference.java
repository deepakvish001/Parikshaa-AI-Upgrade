import java.io.*;
import java.util.*;

public class Main {
    // After sorting, the closest pair sits side by side. A gap is at most 2 * 10^9: it fits in int,
    // but only just, so we keep the values and gaps in long to be safe.
    static long closestGap(long[] a) {
        Arrays.sort(a);
        long best = a[1] - a[0];                   // viz: first
        for (int i = 1; i + 1 < a.length; i++) {
            long gap = a[i + 1] - a[i];            // viz: gap
            if (gap < best) {
                best = gap;                        // viz: better
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (long) in.nval;
        }
        System.out.print(closestGap(a) + "\n");
    }
}
