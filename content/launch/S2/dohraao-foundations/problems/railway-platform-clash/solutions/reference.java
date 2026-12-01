import java.io.*;
import java.util.*;

public class Main {
    static final int MINUTES = 1440;  // minutes 0..1439 in one day

    // "HH:MM" -> minutes after midnight. "10:30" is 10 * 60 + 30 = 630, not 1030.
    static int toMinutes(String text) {
        return Integer.parseInt(text.substring(0, 2)) * 60 + Integer.parseInt(text.substring(3, 5));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // diff[x]: how the number of trains at the station changes at minute x.
        int[] diff = new int[MINUTES + 1];
        for (int k = 0; k < n; k++) {
            int a = toMinutes(in.next());
            int d = toMinutes(in.next());
            diff[a] += 1;  // busy from minute a ...
            diff[d] -= 1;  // viz: mark
        }
        int cur = 0, best = 0;
        for (int m = 0; m < MINUTES; m++) {
            if (diff[m] != 0) {
                cur += diff[m];
                best = Math.max(best, cur);  // viz: change
            }
        }
        System.out.println(best);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
