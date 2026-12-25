import java.io.*;
import java.util.*;

public class Main {
    // h rows, w columns, k dyes. Return the number of valid backdrops, mod 1000000007.
    static long paintBackdrops(int h, int w, int k) {
        long mod = 1000000007L;
        long[] val = new long[1 << 21], nval = new long[1 << 21];
        boolean[] seen = new boolean[1 << 21];
        int[] live = new int[1 << 15], nlive = new int[1 << 15];
        int size = 1;
        val[0] = 1;
        for (int j = 0; j < w; j++) {
            for (int i = 0; i < h; i++) {
                int count = 0;
                for (int at = 0; at < size; at++) {
                    int code = live[at];
                    long v = val[code];
                    val[code] = 0;
                    int[] s = new int[7];
                    int used = 0;
                    for (int x = 0; x <= h; x++) {
                        s[x] = (code >> (3 * x)) & 7;
                        used = Math.max(used, s[x]);
                    }
                    int diag = s[0], same = s[i + 1], up = i > 0 ? s[i] : 0;
                    for (int d = 1; d <= used + 1; d++) {
                        long weight = d <= used ? 1 : k - used;
                        if (weight <= 0 || d == same || (i > 0 && d == up)) continue;
                        if (i > 0 && same != 0 && d != diag && d != up && d != same && diag != up && diag != same && up != same) continue;
                        int[] after = new int[7];
                        int[] name = new int[9];
                        int names = 0, next = 0;
                        after[0] = i < h - 1 ? same : 0;
                        for (int x = 1; x <= h; x++) after[x] = s[x];
                        after[i + 1] = d;
                        for (int x = 0; x <= h; x++) {
                            int c = after[x];
                            if (c != 0 && name[c] == 0) name[c] = ++names;
                            next |= name[c] << (3 * x);
                        }
                        if (!seen[next]) {
                            seen[next] = true;
                            nlive[count++] = next;
                        }
                        nval[next] = (nval[next] + v * weight) % mod;
                    }
                }
                for (int at = 0; at < count; at++) seen[nlive[at]] = false;
                long[] t = val; val = nval; nval = t;
                int[] u = live; live = nlive; nlive = u;
                size = count;  // viz: cell
            }
        }
        long total = 0;
        for (int at = 0; at < size; at++) total = (total + val[live[at]]) % mod;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt(), w = in.nextInt(), k = in.nextInt();
        System.out.println(paintBackdrops(h, w, k));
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
