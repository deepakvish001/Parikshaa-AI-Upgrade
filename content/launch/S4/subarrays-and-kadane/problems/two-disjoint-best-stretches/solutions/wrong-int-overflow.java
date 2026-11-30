import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the running totals in int. With earnings up to 10^9 a day, a block of 3 good days
    // already passes 2^31 - 1 and the total wraps around to a wrong number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] right = new int[n];
        int run = 0;
        for (int i = n - 1; i >= 0; i--) {
            run = a[i] + Math.max(run, 0);
            right[i] = (i == n - 1) ? run : Math.max(right[i + 1], run);
        }
        int cur = 0, leftBest = Integer.MIN_VALUE, ans = Integer.MIN_VALUE;
        for (int i = 0; i + 1 < n; i++) {
            cur = a[i] + Math.max(cur, 0);
            leftBest = Math.max(leftBest, cur);
            ans = Math.max(ans, leftBest + right[i + 1]);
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
