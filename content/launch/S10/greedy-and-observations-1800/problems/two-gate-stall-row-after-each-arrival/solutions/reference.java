import java.io.*;
import java.util.*;

public class Main {
    // Stalls are indexed from 0 in order of arrival. Return the n smallest totals.
    static long[] rowCosts(int[] w, int[] a, int[] b) {
        int n = w.length;
        TreeMap<Double, Integer> place = new TreeMap<>(Collections.reverseOrder());
        double[] keys = new double[n];
        for (int i = 0; i < n; i++) {
            keys[i] = (double) (a[i] - b[i]) / w[i] + 0.0;
            place.put(keys[i], 0);
        }
        int size = 0;
        for (Map.Entry<Double, Integer> e : place.entrySet()) e.setValue(++size);
        long[] wide = new long[size + 1], left = new long[size + 1], right = new long[size + 1], result = new long[n];
        long allW = 0, allA = 0, cost = 0;
        for (int i = 0; i < n; i++) {
            long x = w[i], y = a[i], z = b[i];
            int at = place.get(keys[i]);
            long aheadW = 0, aheadA = 0, aheadB = 0;
            for (int k = at; k > 0; k -= k & -k) {
                aheadW += wide[k];
                aheadA += left[k];
                aheadB += right[k];
            }
            cost += y * aheadW + x * aheadB + z * (allW - aheadW) + x * (allA - aheadA);  // viz: add
            result[i] = cost;
            for (int k = at; k <= size; k += k & -k) {
                wide[k] += x;
                left[k] += y;
                right[k] += z;
            }
            allW += x;
            allA += y;  // viz: keep
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n], a = new int[n], b = new int[n];
        for (int i = 0; i < n; i++) {
            w[i] = in.nextInt();
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : rowCosts(w, a, b)) out.append(x).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
