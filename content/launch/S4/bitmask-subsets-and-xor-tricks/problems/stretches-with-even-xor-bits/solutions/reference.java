import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // popcount(x ^ y) has the parity of popcount(x) + popcount(y), so only the parity bit of
        // each code matters. p[i] = parity of a[0] ^ ... ^ a[i - 1]; p[0] = 0 is the empty prefix.
        // The stretch x..y is even exactly when p[x] == p[y + 1].
        // cz[i] = how many of p[0..i - 1] are 0.
        int[] p = new int[n + 1];
        long[] cz = new long[n + 2];
        cz[1] = 1;   // p[0] = 0
        for (int i = 0; i < n; i++) {
            int bit = Integer.bitCount(a[i]) & 1;
            p[i + 1] = p[i] ^ bit;
            cz[i + 2] = cz[i + 1] + (1 - p[i + 1]);   // viz: prefix
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            // The stretches inside l..r are the pairs of prefixes among p[l..r + 1].
            long m = r - l + 2;
            long z = cz[r + 2] - cz[l];
            long o = m - z;
            long even = z * (z - 1) / 2 + o * (o - 1) / 2;
            long odd = z * o;
            out.append(even).append(' ').append(odd).append('\n');   // viz: query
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
