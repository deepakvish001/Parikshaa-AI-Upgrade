import java.io.*;
import java.util.*;

public class Main {
    // Number of (x, y) with 1 <= x <= a, 1 <= y <= b and x + y - 1 <= W:
    // x is how far the combo reaches left (counting the dish), y how far it reaches right.
    static long pairsWithin(long a, long b, long W) {
        long A = Math.min(a, W);
        long c = Math.max(0, Math.min(W - b + 1, A));  // for x <= c every y in 1..b fits
        long full = c * b;
        long lo = W - A + 1, hi = W - c;               // for x in c+1..A, y can be 1..W-x+1
        long part = hi >= lo ? hi * (hi + 1) / 2 - (lo - 1) * lo / 2 : 0;
        return full + part;
    }

    // Each combo is owned by its LEFTMOST cheapest dish i: it starts after L (previous dish with price <= a[i])
    // and ends before R (next dish with price < a[i]). Dish i owns the combos of length <= W among those.
    static long shortComboTotal(int[] a, int W) {
        int n = a.length;
        int[] left = new int[n], right = new int[n], st = new int[n];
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
        for (int i = 0; i < n; i++) {
            long ways = pairsWithin(i - left[i], right[i] - i, W);  // viz: ways
            total += ways * a[i];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), W = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(shortComboTotal(a, W));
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
