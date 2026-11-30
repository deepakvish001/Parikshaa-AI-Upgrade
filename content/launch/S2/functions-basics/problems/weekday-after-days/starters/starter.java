import java.io.*;
import java.util.*;

public class Main {
    // Return the name of day number d: 0 is "Monday", 1 is "Tuesday", ..., 6 is "Sunday".
    static String dayName(int d) {
        // TODO: your code here
        return "";
    }

    // Return the day number (0 to 6) that comes k days after day d.
    // k can be up to 10^18, so it is a long.
    static int dayAfter(int d, long k) {
        // TODO: your code here
        return 0;
    }

    // One test case: read today's day number and k, print the name of the day after k days.
    static void solve(In in, StringBuilder out) throws IOException {
        int d = in.nextInt();
        long k = in.nextLong();
        out.append(dayName(dayAfter(d, k))).append('\n');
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
