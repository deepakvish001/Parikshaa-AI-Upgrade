import java.io.*;
import java.util.*;

public class Main {
    // a is sorted. Count the pairs i < j with a[i] + a[j] <= x.
    static long countUpto(long[] a, long x) {
        int l = 0, r = a.length - 1;
        long cnt = 0;
        while (l < r) {
            if (a[l] + a[r] <= x) {
                cnt += r - l;   // viz: take
                l++;
            } else {
                r--;   // viz: drop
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
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            Arrays.sort(a);
            long upR = countUpto(a, R);
            long upL = countUpto(a, L - 1);
            long ans = upR - upL;
            out.append(ans).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
