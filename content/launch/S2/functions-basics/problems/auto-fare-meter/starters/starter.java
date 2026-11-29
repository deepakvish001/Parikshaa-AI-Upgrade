import java.io.*;
import java.util.*;

public class Main {
    // Return the fare for a ride of km kilometres:
    // first 2 km: flat 30; km 3 to 10: 15 each; every km after 10: 12 each.
    static long fare(long km) {
        // TODO: your code here
        return 0;
    }

    // One test case: read one ride, print its fare.
    static void solve(In in, StringBuilder out) throws IOException {
        long km = in.nextLong();
        out.append(fare(km)).append('\n');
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
