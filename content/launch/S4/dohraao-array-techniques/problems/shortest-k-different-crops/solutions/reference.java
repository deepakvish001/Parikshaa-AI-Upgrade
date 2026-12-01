import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // cnt[c] = how many fields of the window a[l..r] grow crop c (crop codes are 1..10^5).
        int[] cnt = new int[100001];
        int kinds = 0;      // how many crops have cnt >= 1, the different crops of the window
        int best = n + 1;   // n + 1 means "no window found yet"
        int l = 0;
        for (int r = 0; r < n; r++) {
            int x = a[r];
            cnt[x]++;
            if (cnt[x] == 1) {
                kinds++;   // viz: new
            }
            // While a[l..r] has at least k crops, it is a valid window: record it, then drop field l.
            while (kinds >= k) {
                best = Math.min(best, r - l + 1);   // viz: record
                int y = a[l];
                cnt[y]--;
                if (cnt[y] == 0) kinds--;
                l++;
            }
        }
        System.out.println(best <= n ? best : -1);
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
