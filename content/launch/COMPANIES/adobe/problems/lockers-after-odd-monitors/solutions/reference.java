import java.io.*;
import java.util.*;

public class Main {
    static long root(long x) {
        long r = (long) Math.sqrt((double) x);
        while (r > 0 && r * r > x) r--;
        while ((r + 1) * (r + 1) <= x) r++;
        return r;
    }
    // Return how many lockers from low to high are open at the end.
    static long openLockers(long low, long high) {
        long a = root(high) + root(high / 2);  // viz: squares
        long b = root(low - 1) + root((low - 1) / 2);
        return a - b;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long low = in.nextLong();
            long high = in.nextLong();
            out.append(openLockers(low, high)).append('\n');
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
