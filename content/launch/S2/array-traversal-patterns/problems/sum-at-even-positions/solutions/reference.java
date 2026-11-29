import java.io.*;
import java.util.*;

public class Main {
    // Positions 2, 4, 6, ... are boxes 1, 3, 5, ...: start at box 1 and jump by 2.
    // The total can reach 5 * 10^13, so it is a long.
    static long sumAtEvenPositions(long[] a) {
        int n = a.length;
        long total = 0;
        for (int i = 1; i < n; i += 2) {
            total += a[i];  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(sumAtEvenPositions(a));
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
