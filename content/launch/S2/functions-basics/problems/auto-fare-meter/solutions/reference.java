import java.io.*;
import java.util.*;

public class Main {
    static long fare(long km) {
        long cost;
        // Slab 1: the first 2 km cost a flat 30.
        if (km <= 2) {
            cost = 30;  // viz: flat
        // Slab 2: km 3 to 10 cost 15 each, on top of the 30.
        } else if (km <= 10) {
            cost = 30 + (km - 2) * 15;  // viz: middle
        // Slab 3: the first 10 km cost 30 + 8 * 15 = 150, then 12 for each km after 10.
        } else {
            cost = 30 + 8 * 15 + (km - 10) * 12;  // viz: long
        }
        return cost;
    }

    // One test case: read one ride, print its fare.
    static void solve(In in, StringBuilder out) throws IOException {
        long km = in.nextLong();
        long answer = fare(km);
        out.append(answer).append('\n');  // viz: print
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            solve(in, out);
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
