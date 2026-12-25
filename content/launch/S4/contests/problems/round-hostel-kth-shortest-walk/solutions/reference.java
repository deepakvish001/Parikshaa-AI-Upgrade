import java.io.*;
import java.util.*;

public class Main {
    // Return the k-th smallest of the shorter-way distances between all pairs of doors.
    static int kthWalk(int n, int L, long k, int[] a) {
        int[] sorted = a.clone();
        Arrays.sort(sorted);
        long[] doors = new long[2 * n];
        for (int i = 0; i < n; i++) {
            doors[i] = sorted[i];
            doors[i + n] = (long) sorted[i] + L;
        }
        int low = 0, high = L / 2;
        while (low < high) {
            int mid = low + (high - low) / 2;
            long pairs = 0;
            for (int i = 0, j = 0; i < n; i++) {
                if (j <= i) j = i + 1;
                while (j < i + n && doors[j] <= doors[i] + mid) j++;
                pairs += j - i - 1;
            }
            if (pairs >= k) high = mid;  // viz: half
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        long k = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(kthWalk(n, L, k, a));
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
