import java.io.*;
import java.util.*;

public class Main {
    // result has n characters W, L or D. Return the longest balanced length, or 0.
    static int longestSpell(int n, int p, int q, String result) {
        HashMap<Long, Integer> first = new HashMap<>();
        first.put(0L, 0);
        long total = 0;
        int best = 0;
        for (int i = 1; i <= n; i++) {
            char match = result.charAt(i - 1);
            if (match == 'W') total += q;
            else if (match == 'L') total -= p;
            Integer at = first.get(total);
            if (at != null) {
                best = Math.max(best, i - at);  // viz: seen
            } else {
                first.put(total, i);  // viz: fresh
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), p = in.nextInt(), q = in.nextInt();
        System.out.println(longestSpell(n, p, q, in.next()));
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
