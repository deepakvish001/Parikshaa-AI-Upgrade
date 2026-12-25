import java.io.*;
import java.util.*;

public class Main {
    // Returns {side of the tile, number of tiles}.
    static long[] fewestTiles(long a, long b, long m) {
        long g = a, rest = b;
        while (rest != 0) {
            long next = g % rest;
            g = rest;
            rest = next;
        }
        long side = 1;
        for (long d = 1; d * d <= g; d++) {
            if (g % d != 0) continue;  // viz: try
            if (d <= m && d > side) side = d;
            if (g / d <= m && g / d > side) side = g / d;
        }
        return new long[] {side, (a / side) * (b / side)};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong();
        long b = in.nextLong();
        long m = in.nextLong();
        long[] answer = fewestTiles(a, b, m);
        System.out.println(answer[0] + " " + answer[1]);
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
