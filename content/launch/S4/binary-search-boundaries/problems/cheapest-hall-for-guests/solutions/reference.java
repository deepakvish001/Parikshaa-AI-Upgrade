import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] halls = new long[n];   // capacity * 2^31 + rent, so sorting the numbers sorts by capacity
        for (int i = 0; i < n; i++) {
            long c = in.nextInt(), r = in.nextInt();
            halls[i] = (c << 31) | r;
        }
        Arrays.sort(halls);
        int[] cap = new int[n], rent = new int[n], suf = new int[n];
        for (int i = 0; i < n; i++) {
            cap[i] = (int) (halls[i] >> 31);
            rent[i] = (int) (halls[i] & ((1L << 31) - 1));
        }
        // suf[i] = the smallest rent among the halls i, i + 1, ..., n - 1 (all at least as big as hall i)
        for (int i = n - 1; i >= 0; i--) {
            suf[i] = (i == n - 1) ? rent[i] : Math.min(rent[i], suf[i + 1]);   // viz: suffix
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int g = in.nextInt();
            // first true of "cap[i] >= g": the smallest hall that fits g guests
            int lo = 0, hi = n - 1, idx = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (cap[mid] >= g) {
                    idx = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            int ans = (idx >= 0) ? suf[idx] : -1;
            out.append(ans).append('\n');   // viz: answer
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
