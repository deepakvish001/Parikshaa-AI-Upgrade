import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), m = in.nextLong();
            // a * b mod m by doubling: walk the bits of b, adding a, 2a, 4a, ... (all mod m).
            // Every value stays below m <= 10^18, so a sum of 2 of them is below 2 * 10^18,
            // under the long limit of about 9.22 * 10^18.
            long result = 0, x = a, y = b;
            while (y > 0) {
                if (y % 2 == 1) {
                    result = (result + x) % m;  // viz: add
                }
                x = (x + x) % m;  // viz: double
                y /= 2;
            }
            out.append(result).append('\n');  // viz: print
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
