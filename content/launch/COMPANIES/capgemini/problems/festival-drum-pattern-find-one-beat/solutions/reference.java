import java.io.*;
import java.util.*;

public class Main {
    static int beat(int k, long m) {
        if (k == 1) return 1;
        long half = 1L << (k - 2);
        if (m <= half) return beat(k - 1, half + 1 - m);  // viz: left
        if (m == half + 1) return k;  // viz: middle
        return beat(k - 1, m - half);  // viz: right
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt();
            long m = in.nextLong();
            out.append(beat(k, m)).append('\n');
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
