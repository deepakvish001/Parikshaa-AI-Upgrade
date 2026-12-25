import java.io.*;
import java.util.*;

public class Main {
static long upto(long m) {
    if (m < 0) return 0;
    long[] c = {m, 1, m + 1, 0};
    return c[(int) (m % 4)];
}
    // evening i takes stalls l[i], l[i] + 2^s[i], ... up to r[i]. Return the q XOR codes.
    static long[] luckyCode(int q, long[] l, long[] r, int[] s) {
        long[] codes = new long[q];
        for (int i = 0; i < q; i++) {
            int shift = s[i];
            long count = ((r[i] - l[i]) >> shift) + 1;
            long first = l[i] >> shift;
            long high = upto(first + count - 1) ^ upto(first - 1);
            long low = (count % 2 == 1) ? (l[i] & ((1L << shift) - 1)) : 0;
            codes[i] = (high << shift) | low;  // viz: eve
        }
        return codes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long[] l = new long[q];
        long[] r = new long[q];
        int[] s = new int[q];
        for (int i = 0; i < q; i++) {
            l[i] = in.nextLong();
            r[i] = in.nextLong();
            s[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long c : luckyCode(q, l, r, s)) out.append(c).append('\n');
        System.out.print(out);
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
