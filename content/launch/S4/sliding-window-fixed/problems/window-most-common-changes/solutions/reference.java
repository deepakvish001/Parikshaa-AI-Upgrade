import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // Compress the colours to 0..m-1 so plain arrays work.
        int[] ids = a.clone();
        Arrays.sort(ids);
        int m = 0;
        for (int i = 0; i < n; i++)
            if (m == 0 || ids[m - 1] != ids[i]) ids[m++] = ids[i];
        for (int i = 0; i < n; i++) a[i] = Arrays.binarySearch(ids, 0, m, a[i]);
        int[] f = new int[m];         // f[colour] = tiles of that colour inside the window
        int[] cnt = new int[k + 2];   // cnt[c] = how many colours have exactly c tiles inside
        int maxf = 0;                 // the largest f[colour] inside the window
        int best = k;
        for (int i = 0; i < n; i++) {
            int x = a[i];                         // tile i comes in
            int c = f[x];
            if (c > 0) cnt[c]--;   // cnt[0] is not used
            f[x] = c + 1;
            cnt[c + 1]++;
            maxf = Math.max(maxf, c + 1);
            if (i >= k) {
                int y = a[i - k];                 // tile i - k goes out
                c = f[y];
                cnt[c]--;
                if (c == maxf && cnt[c] == 0) {
                    maxf--;   // viz: drop
                }
                f[y] = c - 1;
                if (c > 1) cnt[c - 1]++;
            }
            if (i >= k - 1) {
                best = Math.min(best, k - maxf);   // viz: window
            }
        }
        System.out.println(best);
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
