import java.io.*;
import java.util.*;

public class Main {
    // Return the m-th lucky token for k, or -1.
    static long mthToken(long k, long m) {
        if (k % 9 != 0) return -1;
        int[] add = new int[17];
        int need = 0;
        for (int i = 0; i < 17; i++) {
            add[i] = (int) (k % 10);
            k /= 10;
            need += add[i];
        }
        need /= 9;
        long cap = 2000000000000L;
        long[][][] ways = new long[18][2][19];
        ways[0][0][0] = 1;
        for (int i = 0; i < 17; i++)
            for (int inward = 0; inward < 2; inward++) {
                int high = add[i] + inward;
                for (int out = 0; out < 2; out++) {
                    int choices = out == 1 ? high : 10 - high;
                    for (int c = 0; c + out < 19; c++)
                        ways[i + 1][out][c + out] = Math.min(cap, ways[i + 1][out][c + out] + ways[i][inward][c] * choices);
                }
            }
        int[] want = {need, -1};
        long x = 0;
        for (int i = 16; i >= 0; i--) {
            int[] below = new int[2];
            int d;
            for (d = 0; d < 10; d++) {
                long found = 0;
                for (int inward = 0; inward < 2; inward++) {
                    int out = d + add[i] + inward >= 10 ? 1 : 0;
                    below[inward] = want[out] >= out ? want[out] - out : -1;
                    if (below[inward] >= 0) found += ways[i][inward][below[inward]];
                }
                if (m <= found) break;
                m -= found;
            }
            x = x * 10 + d;
            want = below;
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long k = in.nextLong(), m = in.nextLong();
            long x = mthToken(k, m);
            System.out.println(x);  // viz: ask
        }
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
