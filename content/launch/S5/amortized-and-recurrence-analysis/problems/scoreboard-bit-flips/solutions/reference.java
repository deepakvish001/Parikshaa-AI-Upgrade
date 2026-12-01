import java.io.*;
import java.util.*;

public class Main {
    // Bulb i (worth 2^i) flips once every 2^i steps, so counting from 0 to n it flips n / 2^i times.
    static long flipsFromZero(long n) {
        long total = 0;
        long step = 1;
        while (step <= n) {
            total += n / step;  // viz: bit
            step *= 2;  // step stays below 2 * 10^18, so it fits in long
        }
        return total;  // viz: total
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong();
            // The flips from a to b are the flips from 0 to b minus the flips from 0 to a.
            out.append(flipsFromZero(b) - flipsFromZero(a)).append('\n');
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
