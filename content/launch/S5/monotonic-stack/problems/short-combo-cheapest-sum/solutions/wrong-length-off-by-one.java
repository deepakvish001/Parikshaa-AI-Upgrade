import java.io.*;
import java.util.*;

public class Main {
    // Counts the pairs with x + y <= W instead of x + y - 1 <= W: it forgets that the cheapest dish is
    // counted in both x and y, so every combo of exactly W dishes is dropped.
    static long pairsWithin(long a, long b, long W) {
        long cnt = 0;
        long A = Math.min(a, W);
        for (long x = 1; x <= A; x++) cnt += Math.max(0, Math.min(b, W - x));
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), W = in.nextInt();
        int[] a = new int[n], left = new int[n], right = new int[n], st = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] > a[i]) top--;
            left[i] = top == 0 ? -1 : st[top - 1];
            st[top++] = i;
        }
        top = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (top > 0 && a[st[top - 1]] >= a[i]) top--;
            right[i] = top == 0 ? n : st[top - 1];
            st[top++] = i;
        }
        long total = 0;
        for (int i = 0; i < n; i++) total += pairsWithin(i - left[i], right[i] - i, W) * a[i];
        System.out.println(total);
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
