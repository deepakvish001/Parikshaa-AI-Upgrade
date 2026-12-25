import java.io.*;
import java.util.*;

public class Main {
    // Return the three 1-based starting plots.
    static int[] bestBlocks(int[] a, int k) {
        int n = a.length, m = n - k + 1;
        long[] w = new long[m];
        for (int i = 0; i < k; i++) w[0] += a[i];
        for (int i = 1; i < m; i++) w[i] = w[i - 1] + a[i + k - 1] - a[i - 1];
        int[] left = new int[m];
        int[] right = new int[m];
        for (int i = 1; i < m; i++) left[i] = w[i] > w[left[i - 1]] ? i : left[i - 1];
        right[m - 1] = m - 1;
        for (int i = m - 2; i >= 0; i--) right[i] = w[i] >= w[right[i + 1]] ? i : right[i + 1];
        long top = -1;
        int[] ans = {1, 1, 1};
        for (int mid = k; mid < m - k; mid++) {
            int x = left[mid - k], y = right[mid + k];
            long total = w[x] + w[mid] + w[y];  // viz: mid
            if (total > top) {
                top = total;
                ans = new int[] {x + 1, mid + 1, y + 1};
            }
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] ans = bestBlocks(a, k);
        System.out.println(ans[0] + " " + ans[1] + " " + ans[2]);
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
