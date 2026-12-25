import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the value of bill i. Return the total number of carries over all pairs.
    static long bellRings(int n, int[] a) {
        long total = 0;
        int largest = 0;
        for (int v : a) largest = Math.max(largest, v);
        int[] low = new int[n];
        for (int k = 1; (largest >> (k - 1)) > 0; k++) {
            int limit = 1 << k;
            for (int i = 0; i < n; i++) low[i] = a[i] & (limit - 1);
            Arrays.sort(low);
            int left = 0, right = n - 1;
            long pairs = 0;
            while (left < right) {
                if (low[left] >= limit - low[right]) {
                    pairs += right - left;
                    right--;
                } else {
                    left++;
                }
            }
            total += pairs;  // viz: column
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bellRings(n, a));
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
