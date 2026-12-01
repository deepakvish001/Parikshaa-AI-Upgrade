import java.io.*;
import java.util.*;

public class Main {
    // One walk: cur* is the streak we are in, best* is the longest streak so far (the first one on a tie).
    // Returns {bestLen, bestStart}.
    static int[] longestRain(int[] rain) {
        int bestLen = 0, bestStart = 0;
        int curLen = 0, curStart = 0;
        for (int i = 0; i < rain.length; i++) {
            if (rain[i] > 0) {
                if (curLen == 0) curStart = i + 1;  // a new streak starts on day i + 1
                curLen++;
                if (curLen > bestLen) {
                    bestLen = curLen;
                    bestStart = curStart;  // viz: best
                }
            } else {
                curLen = 0;
            }
        }
        return new int[] {bestLen, bestStart};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] rain = new int[n];
            for (int i = 0; i < n; i++) rain[i] = in.nextInt();
            int[] best = longestRain(rain);
            String line = best[0] + " " + best[1];
            out.append(line).append('\n');  // viz: print
        }
        System.out.print(out);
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
