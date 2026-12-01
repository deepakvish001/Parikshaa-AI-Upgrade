import java.io.*;
import java.util.*;

public class Main {
    // Check 400 first, then 100, then 4. The order matters.
    static boolean isLeap(long y) {
        if (y % 400 == 0) return true;
        if (y % 100 == 0) return false;
        return y % 4 == 0;
    }

    static long countLeapYears(long y1, long y2) {
        long count = 0;
        for (long y = y1; y <= y2; y++) {  // <= y2, so the last year is checked too
            if (isLeap(y)) {
                count++;  // viz: leap
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long y1 = in.nextLong(), y2 = in.nextLong();
            long answer = countLeapYears(y1, y2);
            out.append(answer).append('\n');  // viz: print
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
