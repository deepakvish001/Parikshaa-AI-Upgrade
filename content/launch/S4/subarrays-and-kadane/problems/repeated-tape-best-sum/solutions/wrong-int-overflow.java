import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps k and the copy total in int, so (k - 2) * total is an int product. It passes
    // 2^31 - 1 as soon as k is large, wraps around, and a wrong number is printed.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] v = new long[n];
        int total = 0;
        for (int i = 0; i < n; i++) {
            v[i] = in.nextInt();
            total += (int) v[i];
        }
        int cells = (k == 1) ? n : 2 * n;
        long cur = 0, best2 = Long.MIN_VALUE;
        for (int i = 0; i < cells; i++) {
            long x = v[i % n];
            cur = (cur > 0) ? cur + x : x;
            best2 = Math.max(best2, cur);
        }
        long ans = best2;
        if (k >= 2 && total > 0) ans = best2 + (k - 2) * total;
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
