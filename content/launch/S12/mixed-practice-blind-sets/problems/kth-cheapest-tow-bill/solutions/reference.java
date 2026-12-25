import java.io.*;
import java.util.*;

public class Main {
    // Return the k-th smallest (length * sum) over all runs of w.
    static long kthBill(int[] w, long k) {
        int n = w.length;
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + w[i];
        long lo = 1, hi = n * prefix[n];
        while (lo < hi) {
            long mid = (lo + hi) / 2;  // viz: try
            long found = 0;
            for (int right = 1, left = 0; right <= n; right++) {
                while (left < right && (long) (right - left) * (prefix[right] - prefix[left]) > mid) left++;
                found += right - left;
            }
            if (found >= k) {
                hi = mid;  // viz: yes
            } else {
                lo = mid + 1;  // viz: no
            }
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(kthBill(w, k));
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
