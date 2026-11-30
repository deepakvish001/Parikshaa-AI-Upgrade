import java.io.*;
import java.util.*;

public class Main {
    // Return the fare of one ride: d metres and w waiting minutes.
    static long fareOf(long d, long w) {
        // TODO: your code here
        return 0;
    }

    // Return a new array: box i holds the fare of ride i. Tip: call fareOf.
    static long[] rideFares(long[] dist, long[] wait) {
        int t = dist.length;
        long[] fares = new long[t];
        // TODO: your code here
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
