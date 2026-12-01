import java.io.*;
import java.util.*;

public class Main {
    // Bug: the prices are kept in int[] (each one fits), but a[l] + a[r] is then an int sum. Two prices
    // near 2 * 10^9 add up past 2^31 - 1, wrap around to a negative number, and look "<= x".
    static long countUpto(int[] a, long x) {
        int l = 0, r = a.length - 1;
        long cnt = 0;
        while (l < r) {
            if (a[l] + a[r] <= x) {
                cnt += r - l;
                l++;
            } else {
                r--;
            }
        }
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long L = in.nextLong(), R = in.nextLong();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            Arrays.sort(a);
            out.append(countUpto(a, R) - countUpto(a, L - 1)).append('\n');
        }
        System.out.print(out);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
