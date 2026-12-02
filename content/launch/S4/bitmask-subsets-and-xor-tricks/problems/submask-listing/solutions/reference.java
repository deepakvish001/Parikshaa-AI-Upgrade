import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int m = in.nextInt();
            // Every submask keeps only bits of m: there are 2^popcount(m) of them.
            out.append(1 << Integer.bitCount(m)).append('\n');
            int s = m;  // viz: start
            while (true) {
                out.append(s);
                if (s == 0) break;  // 0, the empty pack, is the last submask: stop only after printing it
                out.append(' ');
                int prev = s;
                s = (prev - 1) & m;  // viz: step
            }
            out.append('\n');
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
