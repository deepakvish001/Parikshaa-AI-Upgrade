import java.io.*;
import java.util.*;

public class Main {
    // Mistake: the carry is an int. Grain from many heavy sacks at the back passes 2^31 - 1 kilos,
    // the int wraps to a negative number, and a too small x looks possible.
    static boolean canLevel(int[] a, int x) {
        int carry = 0;
        for (int i = a.length - 1; i >= 1; i--) {
            int v = a[i] + carry;
            carry = v > x ? v - x : 0;
        }
        return a[0] + carry <= x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int hi = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            hi = Math.max(hi, a[i]);
        }
        int lo = 0, ans = hi;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (canLevel(a, mid)) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
