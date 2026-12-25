import java.io.*;
import java.util.*;

public class Main {
    // road[i].charAt(j) is 'G', 'F' or '.'. Return {sum of trip lengths, pairs without a trip}.
    static long[] learnerTrips(int n, String[] road) {
        int words = (n + 63) >> 6;
        long[][] ground = new long[n][words], fly = new long[n][words];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                char kind = road[i].charAt(j);
                if (kind == 'G') ground[i][j >> 6] |= 1L << (j & 63);
                if (kind == 'F') fly[i][j >> 6] |= 1L << (j & 63);
            }
        }
        long total = 0, missing = 0;
        for (int s = 0; s < n; s++) {
            long[] free = new long[words], flown = new long[words];
            long[] seenFree = new long[words], seenFlown = new long[words], seen = new long[words];
            free[s >> 6] = seenFree[s >> 6] = seen[s >> 6] = 1L << (s & 63);
            int have = 1, length = 0;
            boolean more = true;
            while (more && have < n && length < n - 1) {
                length++;
                long[] byGround = new long[words], byFly = new long[words];
                for (int w = 0; w < words; w++) {
                    for (long x = free[w]; x != 0; x &= x - 1) {
                        int v = (w << 6) + Long.numberOfTrailingZeros(x);
                        for (int y = 0; y < words; y++) {
                            byGround[y] |= ground[v][y];
                            byFly[y] |= fly[v][y];
                        }
                    }
                    for (long x = flown[w]; x != 0; x &= x - 1) {
                        int v = (w << 6) + Long.numberOfTrailingZeros(x);
                        for (int y = 0; y < words; y++) byGround[y] |= ground[v][y];
                    }
                }
                int fresh = 0;
                more = false;
                for (int y = 0; y < words; y++) {
                    free[y] = byGround[y] & ~seenFree[y];
                    seenFree[y] |= free[y];
                    flown[y] = byFly[y] & ~(seenFree[y] | seenFlown[y]);
                    seenFlown[y] |= flown[y];
                    long now = free[y] | flown[y];
                    if (now != 0) more = true;
                    fresh += Long.bitCount(now & ~seen[y]);
                    seen[y] |= now;
                }
                total += (long) length * fresh;  // viz: level
                have += fresh;
            }
            missing += n - have;
        }
        return new long[] {total, missing};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] road = new String[n];
        for (int i = 0; i < n; i++) road[i] = in.next();
        long[] answer = learnerTrips(n, road);
        System.out.println(answer[0] + " " + answer[1]);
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
