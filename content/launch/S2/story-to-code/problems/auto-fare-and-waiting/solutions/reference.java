import java.io.*;
import java.util.*;

public class Main {
    // Base fare 30 covers the first 1500 m. Every started km after that costs 15.
    // The first 5 waiting minutes are free; every later minute costs 1.
    static long fareOf(long d, long w) {
        long km = 0;
        if (d > 1500) {
            km = (d - 1500 + 999) / 1000;  // viz: km
        }
        long late = 0;
        if (w > 5) {
            late = w - 5;
        }
        long fare = 30 + 15 * km + late;  // viz: price
        return fare;
    }

    static long[] rideFares(long[] dist, long[] wait) {
        int t = dist.length;
        long[] fares = new long[t];
        for (int i = 0; i < t; i++) {
            fares[i] = fareOf(dist[i], wait[i]);
        }
        return fares;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        long[] dist = new long[t], wait = new long[t];
        for (int i = 0; i < t; i++) {
            dist[i] = in.nextLong();
            wait[i] = in.nextLong();
        }
        long[] fares = rideFares(dist, wait);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            if (i > 0) out.append(' ');
            out.append(fares[i]);
        }
        System.out.println(out);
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
