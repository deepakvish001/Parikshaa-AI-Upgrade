import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i] belong to job i (1-based, index 0 is unused). Return the count modulo 1000000007.
    static int countBatchings(int n, int[] a, int[] b) {
        long mod = 1000000007L;
        long[] tree = new long[n + 2];
        long[] ways = new long[n + 1];
        int[] head = new int[n + 1];
        int[] next = new int[n + 1];
        java.util.Arrays.fill(head, -1);
        ways[0] = 1;
        if (a[1] <= n) {
            next[0] = -1;
            head[a[1]] = 0;
        }
        for (int i = 1; i <= n; i++) {
            for (int j = head[i]; j >= 0; j = next[j])
                for (int k = j + 1; k <= n + 1; k += k & -k) tree[k] = (tree[k] + ways[j]) % mod;  // viz: open
            long total = 0;
            for (int k = i; k > 0; k &= k - 1) total += tree[k];
            for (int k = Math.max(0, i - b[i]); k > 0; k &= k - 1) total -= tree[k];
            ways[i] = (total % mod + mod) % mod;  // viz: ways
            if (i < n && i + a[i + 1] <= n) {
                next[i] = head[i + a[i + 1]];
                head[i + a[i + 1]] = i;
            }
        }
        return (int) ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n + 1];
        int[] b = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        for (int i = 1; i <= n; i++) b[i] = in.nextInt();
        System.out.println(countBatchings(n, a, b));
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
