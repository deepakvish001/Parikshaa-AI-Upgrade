import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: compares doubles with a tolerance, but EPS = 0.01 is as big as 1 paisa, the step
    // between prices. A pair that misses T by 1 paisa is counted as a match.
    static final double EPS = 0.01;

    static int lowerBound(double[] a, int from, double v) {
        int lo = from, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] < v) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    static int upperBound(double[] a, int from, double v) {
        int lo = from, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (a[mid] <= v) lo = mid + 1; else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        double target = Double.parseDouble(next());
        double[] a = new double[n];
        for (int i = 0; i < n; i++) a[i] = Double.parseDouble(next());
        Arrays.sort(a);
        long ans = 0;
        for (int i = 0; i < n; i++) {
            double want = target - a[i];
            ans += upperBound(a, i + 1, want + EPS) - lowerBound(a, i + 1, want - EPS);
        }
        System.out.println(ans);
    }
}
