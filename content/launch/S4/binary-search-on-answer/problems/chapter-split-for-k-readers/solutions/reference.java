import java.io.*;
import java.util.*;

public class Main {
    // Fewest readers needed if nobody may read more than x pages: give each reader chapters
    // in order while they fit. x >= max(p), so every chapter fits on its own.
    // Sums reach 10^14, so long; stop as soon as more than k readers are needed.
    static int blocksAt(long[] p, long x, int k) {
        int blocks = 1;
        long cur = 0;
        for (long v : p) {
            if (cur + v > x) {
                blocks++;
                if (blocks > k) return blocks;
                cur = v;
            } else {
                cur += v;
            }
        }
        return blocks;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] p = new long[n];
        long longest = 0, total = 0;
        for (int i = 0; i < n; i++) {
            p[i] = in.nextLong();
            longest = Math.max(longest, p[i]);
            total += p[i];
        }
        // Decision: can the chapters be split into at most k blocks of at most x pages? If x works, x + 1 works.
        // (At most k is enough: k <= n, so a split with fewer blocks can be cut further into exactly k.)
        // lo = max(p): the longest chapter must fit in someone's block. hi = sum(p): 1 block holds everything.
        int[] starts = new int[k];  // the split, filled in after the search
        int pos = 0;
        long lo = longest, hi = total;
        long ans = hi;  // viz: range
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            int blocks = blocksAt(p, mid, k);  // viz: mid
            if (blocks <= k) {
                ans = mid;
                hi = mid - 1;  // viz: yes
            } else {
                lo = mid + 1;  // viz: no
            }
        }
        // The split: each reader in turn takes as many chapters as fit in ans pages,
        // but always leaves at least 1 chapter for every reader still to come.
        for (int j = 0; j < k; j++) {
            int start = pos;
            long cur = 0;
            while (pos < n && cur + p[pos] <= ans && n - (pos + 1) >= k - 1 - j) {
                cur += p[pos];
                pos++;
            }
            starts[j] = start + 1;  // viz: reader
        }
        StringBuilder out = new StringBuilder();
        out.append(ans).append('\n');
        for (int j = 0; j < k; j++) {
            if (j > 0) out.append(' ');
            out.append(starts[j]);
        }
        out.append('\n');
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
