import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            int[] cnt = new int[30];   // cnt[b] = how many days of the window a[l..r] have bit b
            int cur = 0;               // the OR of the window a[l..r]
            int l = 0;
            int best = -1;             // the shortest length found so far; -1 = none yet
            for (int r = 0; r < n; r++) {
                for (int b = 0; b < 30; b++)   // add day r: count each of its bits
                    if ((a[r] >> b & 1) == 1) cnt[b]++;
                cur |= a[r];
                while (l < r) {
                    int lost = 0;   // the bits only day l has: they leave with it
                    for (int b = 0; b < 30; b++)
                        if ((a[l] >> b & 1) == 1 && cnt[b] == 1) lost |= 1 << b;
                    if ((cur ^ lost) < k) break;   // without day l the OR drops below k: keep day l
                    for (int b = 0; b < 30; b++)   // remove day l
                        if ((a[l] >> b & 1) == 1) cnt[b]--;
                    cur ^= lost;
                    l++;   // viz: drop
                }
                if (cur >= k) {   // a[l..r] is the shortest stretch ending at day r with OR >= k
                    int length = r - l + 1;
                    best = (best == -1) ? length : Math.min(best, length);   // viz: fit
                }
            }
            out.append(best).append('\n');
        }
        System.out.print(out);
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
