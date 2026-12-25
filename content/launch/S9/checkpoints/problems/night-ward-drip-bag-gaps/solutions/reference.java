import java.io.*;
import java.util.*;

public class Main {
    // A bag holds v ml, gives r ml a minute, the nurse looks every c minutes. Return the dry minutes in the first T.
    static long dryMinutes(long v, long r, long c, long T) {
        long lasts = (v + r - 1) / r;  // viz: lasts
        long roundLength = (lasts + c - 1) / c * c;  // viz: round
        long whole = T / roundLength, rest = T % roundLength;
        return whole * (roundLength - lasts) + Math.max(0L, rest - lasts);  // viz: total
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long v = in.nextLong(), r = in.nextLong(), c = in.nextLong(), T = in.nextLong();
            out.append(dryMinutes(v, r, c, T)).append('\n');
        }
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
