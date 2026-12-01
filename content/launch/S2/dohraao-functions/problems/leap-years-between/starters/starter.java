import java.io.*;
import java.util.*;

public class Main {
    // Return true if y is a leap year (rules: 400, then 100, then 4).
    static boolean isLeap(long y) {
        // TODO: your code here
        return false;
    }

    // Return how many years from y1 to y2 (both included) are leap years. Tip: use isLeap.
    static long countLeapYears(long y1, long y2) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long y1 = in.nextLong(), y2 = in.nextLong();
            out.append(countLeapYears(y1, y2)).append('\n');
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
