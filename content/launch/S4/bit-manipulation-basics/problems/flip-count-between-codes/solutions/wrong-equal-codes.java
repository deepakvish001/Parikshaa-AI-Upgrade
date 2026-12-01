import java.io.*;
import java.util.*;

// Mistake: forgets the case a == b. Then a ^ b = 0 and Long.numberOfTrailingZeros(0) is 64, so it
// prints "0 64" instead of "0 -1".
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            long a = in.nextLong(), b = in.nextLong();
            long x = a ^ b;
            out.append(Long.bitCount(x)).append(' ').append(Long.numberOfTrailingZeros(x)).append('\n');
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
