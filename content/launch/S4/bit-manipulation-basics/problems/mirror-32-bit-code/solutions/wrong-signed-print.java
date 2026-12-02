import java.io.*;
import java.util.*;

// Mistake: builds the right 32 bits in an int, but prints the int as it is. When bit 0 of the
// code is set, bit 31 of the answer is set, and Java prints a negative number.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int x = (int) in.nextLong();
            int y = 0;
            for (int i = 0; i < 32; i++) {
                y = (y << 1) | ((x >>> i) & 1);
            }
            out.append(y).append('\n');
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
