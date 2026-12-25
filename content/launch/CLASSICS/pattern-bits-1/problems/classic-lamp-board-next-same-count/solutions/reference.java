import java.io.*;
import java.util.*;

public class Main {
    static int stepUp(int v) {
        int low = v & -v;
        int carried = v + low;
        return carried | (((carried ^ v) >> 2) / low);
    }

    // Return {next larger, next smaller} with as many ones as x inside 30 bits, -1 when there is none.
    static int[] lampNeighbours(int x) {
        final int full = (1 << 30) - 1;
        int larger = stepUp(x);
        if (larger > full) larger = -1;
        int smaller = -1;
        if (x != full) {
            int other = stepUp(full ^ x);
            if (other <= full) smaller = full ^ other;
        }
        return new int[] {larger, smaller};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int x = in.nextInt();
            int[] ans = lampNeighbours(x);
            out.append(ans[0]).append(' ').append(ans[1]).append('\n');  // viz: ask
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
