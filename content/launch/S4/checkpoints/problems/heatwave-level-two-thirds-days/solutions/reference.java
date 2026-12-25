import java.io.*;
import java.util.*;

public class Main {
    static boolean possible(int k, int[] t, int v) {
        int now = 0, old = 0, low = 0;
        for (int j = 0; j < t.length; j++) {
            now += t[j] >= v ? 1 : -2;
            if (j >= k) {
                old += t[j - k] >= v ? 1 : -2;
                low = Math.min(low, old);
            }
            if (j >= k - 1) {
                if (now >= low) return true;  // viz: test
            }
        }
        return false;
    }

    static int heatLevel(int n, int k, int[] t) {
        int lo = 1, hi = 1000000;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (possible(k, t, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(heatLevel(n, k, t));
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
