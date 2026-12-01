import java.io.*;
import java.util.*;

// Mistake: builds the mask as 1 << i with an int 1. Java takes an int shift count mod 32, so
// 1 << 40 is 1 << 8 and 1 << 62 is 1 << 30: high switches are checked at the wrong place.
// The fix is 1L << i (a long) or (x >> i) & 1.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        long x = in.nextLong();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int i = in.nextInt();
            out.append((x & (1 << i)) != 0 ? "ON\n" : "OFF\n");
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
