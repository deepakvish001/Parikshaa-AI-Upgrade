import java.io.*;
import java.util.*;

public class Main {
    // The tie rule is right, but (i - left) * (right - i) is computed in int: for a day in the middle of
    // 10^5 equal-or-smaller days it is about 2.5 * 10^9, past 2147483647, and wraps to a negative number.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] f = new int[n], left = new int[n], right = new int[n], st = new int[n];
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && f[st[top - 1]] < f[i]) top--;
            left[i] = top == 0 ? -1 : st[top - 1];
            st[top++] = i;
        }
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && f[st[top - 1]] <= f[i]) top--;
            right[i] = top == 0 ? n : st[top - 1];
            st[top++] = i;
        }
        long cnt = 0, total = 0;
        for (int i = 0; i < n; i++) {
            if (lo <= f[i] && f[i] <= hi) {
                int ways = (i - left[i]) * (right[i] - i);
                cnt += ways;
                total += (long) ways * f[i];
            }
        }
        System.out.println(cnt + " " + total);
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
