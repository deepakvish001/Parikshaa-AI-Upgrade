import java.io.*;
import java.util.*;

public class Main {
    static long[] h, w;

    // Return the biggest banner area over shops lo..hi: (lowest awning) * (total width).
    // Areas reach 10^18: use long.
    static long bestArea(int lo, int hi) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
        int n = in.nextInt();
        w = new long[n];
        h = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        System.out.println(bestArea(0, n - 1));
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
