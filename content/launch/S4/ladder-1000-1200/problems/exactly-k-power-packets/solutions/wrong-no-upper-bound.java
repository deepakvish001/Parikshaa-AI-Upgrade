import java.io.*;
import java.util.*;

// Mistake: checks that k is at least the number of set bits, but forgets k <= n. For n = 5
// and k = 6 it splits everything into 1-gram packets, still has 1 packet too few, and prints
// YES with 5 packets.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong();
            long k = in.nextLong();
            long[] cnt = new long[31];
            for (int j = 0; j < 31; j++) cnt[j] = (n >> j) & 1;
            long have = Long.bitCount(n);
            if (k < have) {
                out.append("NO\n");
                continue;
            }
            long need = k - have;
            for (int j = 30; j >= 1 && need > 0; j--) {
                long x = Math.min(cnt[j], need);
                cnt[j] -= x;
                cnt[j - 1] += 2 * x;
                need -= x;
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
