import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // key of a turned tile: smaller * (10^9 + 1) + larger, unique because larger <= 10^9
        HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);   // key -> how many tiles so far
        long pairs = 0;
        for (int i = 0; i < n; i++) {
            long a = in.nextLong(), b = in.nextLong();
            long lo = Math.min(a, b), hi = Math.max(a, b);   // turn the tile: smaller number first
            long key = lo * 1000000001L + hi;
            int seen = cnt.getOrDefault(key, 0);
            pairs += seen;   // viz: tile
            cnt.put(key, seen + 1);
        }
        System.out.println(pairs);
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
