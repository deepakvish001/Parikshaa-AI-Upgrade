import java.io.*;
import java.util.*;

public class Main {
    static int fewestPhotoDays(long[][] stays) {
        // Sort by the last day; on the same last day, the later first day (shorter stay) first.
        Arrays.sort(stays, (x, y) -> x[1] != y[1] ? Long.compare(x[1], y[1]) : Long.compare(y[0], x[0]));
        long p1 = -1, p2 = -1;  // the two latest photo days chosen so far, p1 < p2
        int days = 0;
        for (long[] s : stays) {
            long a = s[0], b = s[1];
            if (a <= p1) {
                int have = 2;  // viz: skip
            } else if (a <= p2) {
                // Only p2 is inside: add the last day b.
                p1 = p2;
                p2 = b;
                days += 1;  // viz: one
            } else {
                // No photo day inside: add the last two days b - 1 and b.
                p1 = b - 1;
                p2 = b;
                days += 2;  // viz: two
            }
        }
        return days;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[][] stays = new long[n][2];
        for (int i = 0; i < n; i++) {
            stays[i][0] = in.nextLong();
            stays[i][1] = in.nextLong();
        }
        System.out.println(fewestPhotoDays(stays));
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
