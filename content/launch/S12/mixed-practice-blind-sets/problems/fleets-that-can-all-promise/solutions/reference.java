import java.io.*;
import java.util.*;

public class Main {
    static boolean keeps(int[] a, int k, int low, int x) {
        int n = a.length, size = 2 * n + 1;
        int[] prefix = new int[n + 1], tree = new int[size + 1], dp = new int[n + 1];
        Arrays.fill(tree, -1);
        Arrays.fill(dp, -1);
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (a[i] >= x ? 1 : -1);
        dp[0] = 0;
        for (int i = low; i <= n; i++) {
            int j = i - low;
            if (dp[j] >= 0)
                for (int at = prefix[j] + n + 1; at <= size; at += at & -at) tree[at] = Math.max(tree[at], dp[j]);
            int found = -1;
            for (int at = prefix[i] + n + 1; at > 0; at &= at - 1) found = Math.max(found, tree[at]);
            if (found >= 0) dp[i] = found + 1;
        }
        return dp[n] >= k;
    }

    // a holds the powers. Return the largest promise, or -1.
    static int bestPromise(int n, int k, int low, int[] a) {
        if ((long) k * low > n) return -1;
        int[] values = a.clone();
        Arrays.sort(values);
        int left = 0, right = n - 1;
        while (left < right) {
            int mid = (left + right + 1) / 2;  // viz: mid
            if (keeps(a, k, low, values[mid])) left = mid;  // viz: up
            else right = mid - 1;  // viz: down
        }
        return values[left];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), low = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestPromise(n, k, low, a));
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
