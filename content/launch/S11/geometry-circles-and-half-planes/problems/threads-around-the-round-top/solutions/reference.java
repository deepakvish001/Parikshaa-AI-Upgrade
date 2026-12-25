import java.io.*;
import java.util.*;

public class Main {
    static int firstAtLeast(double[] a, double v) {
        int low = 0, high = a.length;
        while (low < high) {
            int mid = (low + high) >>> 1;
            if (a[mid] < v) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    static int firstAbove(double[] a, double v) {
        int low = 0, high = a.length;
        while (low < high) {
            int mid = (low + high) >>> 1;
            if (a[mid] <= v) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    // nails[i] is {x, y}. Return the number of pairs.
    static long countThreads(int R, int[][] nails) {
        double eps = 1e-11, turn = 2 * Math.PI;
        int n = nails.length;
        double[] from = new double[n], to = new double[n], around = new double[3 * n];
        for (int i = 0; i < n; i++) {
            double half = Math.acos(R / Math.hypot(nails[i][0], nails[i][1]));
            double start = Math.atan2(nails[i][1], nails[i][0]) - half;
            while (start < 0) start += turn;
            from[i] = start;
            to[i] = start + 2 * half;  // viz: arc
        }
        double[] starts = from.clone();
        Arrays.sort(starts);
        for (int i = 0; i < n; i++) {
            around[i] = starts[i] - turn;
            around[n + i] = starts[i];
            around[2 * n + i] = starts[i] + turn;
        }
        long inside = 0, equal = 0;
        for (int i = 0; i < n; i++) {
            int first = firstAtLeast(around, from[i] - eps);
            inside += firstAbove(around, to[i] + eps) - first - 1;
            equal += firstAbove(around, from[i] + eps) - first - 1;
        }
        return inside - equal / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), R = in.nextInt();
        int[][] nails = new int[n][2];
        for (int i = 0; i < n; i++) {
            nails[i][0] = in.nextInt();
            nails[i][1] = in.nextInt();
        }
        System.out.println(countThreads(R, nails));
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
