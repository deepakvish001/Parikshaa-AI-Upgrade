import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(int[] out, int limit) {
        return out['B'] <= limit && out['P'] <= limit && out['S'] <= limit && out['F'] <= limit;
    }

    // roster has letters B, P, S, F. Return the length of the shortest block.
    static int shortestRewrite(String roster) {
        int n = roster.length(), limit = n / 4;
        int[] out = new int[128];
        for (int i = 0; i < n; i++) out[roster.charAt(i)]++;
        if (fits(out, limit)) return 0;
        int best = n, left = 0;
        for (int right = 0; right < n; right++) {
            out[roster.charAt(right)]--;  // viz: take
            while (fits(out, limit)) {
                best = Math.min(best, right - left + 1);
                out[roster.charAt(left)]++;  // viz: give
                left++;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String roster = in.next();
        System.out.println(shortestRewrite(roster));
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
