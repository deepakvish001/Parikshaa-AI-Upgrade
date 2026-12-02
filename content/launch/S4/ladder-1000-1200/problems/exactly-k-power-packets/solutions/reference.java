import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long k = in.nextLong();
            // cnt[j] = packets of 2^j grams. Start from the binary form of n: the fewest packets.
            long[] cnt = new long[31];
            for (int j = 0; j < 31; j++) cnt[j] = (n >> j) & 1;
            long have = Long.bitCount(n);  // viz: start
            // Fewest packets = the set bits of n; most packets = n packets of 1 gram.
            if (k < have || k > n) {
                out.append("NO\n");  // viz: no
                continue;
            }
            long need = k - have;
            // Splitting 1 packet of 2^j into 2 of 2^(j-1) adds 1 packet. Split from the top down,
            // many at once, so the halves can be split again further down.
            for (int j = 30; j >= 1 && need > 0; j--) {
                long x = Math.min(cnt[j], need);
                if (x > 0) {
                    cnt[j] -= x;
                    cnt[j - 1] += 2 * x;
                    need -= x;  // viz: split
                }
            }
            int m = 0;
            for (int j = 0; j < 31; j++)
                if (cnt[j] > 0) m++;
            out.append("YES\n").append(m).append('\n');
            for (int j = 0; j < 31; j++)
                if (cnt[j] > 0) out.append(1L << j).append(' ').append(cnt[j]).append('\n');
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
