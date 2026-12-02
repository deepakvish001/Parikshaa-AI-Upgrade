import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        int mx = 0;
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            mx = Math.max(mx, a[i]);
        }
        int ans = 0;
        int[] cand = a;   // the masks that have every bit of ans so far
        int size = n;
        long kept = size;
        int top = 31 - Integer.numberOfLeadingZeros(mx);   // -1 when every mask is 0
        int[] withb = new int[n];
        for (int b = top; b >= 0; b--) {   // bits are numbered from 0, the lowest bit
            int m = 0;
            for (int i = 0; i < size; i++)
                if (((cand[i] >> b) & 1) == 1) withb[m++] = cand[i];
            if (m >= 2) {   // 2 candidates share bit b: it is worth more than all lower bits together
                int[] t = cand; cand = withb; withb = t;
                size = m;
                ans |= 1 << b;   // b <= 29, so an int shift is safe here
            }
            kept = size;   // viz: bit
        }
        // every pair of candidates has AND exactly ans, and no other pair does
        long pairs = kept * (kept - 1) / 2;   // viz: count
        System.out.println(ans + " " + pairs);   // up to about 2 * 10^10 pairs: a long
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
