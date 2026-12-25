import java.io.*;
import java.util.*;

public class Main {
    // days[d] has '1' at i if note i was yes on day d. Return the number of independent pairs.
    static int countFreePairs(int n, int m, String[] days) {
        long[] cnt = new long[m];
        for (String day : days)
            for (int i = 0; i < m; i++) if (day.charAt(i) == '1') cnt[i]++;
        int pairs = 0;
        for (int i = 0; i < m; i++) {
            for (int j = i + 1; j < m; j++) {
                long both = 0;
                for (String day : days) if (day.charAt(i) == '1' && day.charAt(j) == '1') both++;
                if (both * n == cnt[i] * cnt[j]) pairs++;  // viz: pair
            }
        }
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String[] days = new String[n];
        for (int d = 0; d < n; d++) days[d] = in.next();
        System.out.println(countFreePairs(n, m, days));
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
