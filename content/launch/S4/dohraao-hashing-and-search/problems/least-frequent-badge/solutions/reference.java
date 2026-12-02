import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] badges = new int[n];
        for (int i = 0; i < n; i++) badges[i] = in.nextInt();
        // Badges go up to 10^9, too big for an array index, so a hash map maps badge -> times seen.
        HashMap<Integer, Integer> seen = new HashMap<>(2 * n);
        for (int i = 0; i < n; i++) {
            int b = badges[i];
            seen.merge(b, 1, Integer::sum);  // viz: count
        }
        // Every count is at most n, so n + 1 is larger than any real count.
        int best = 0, bestCount = n + 1;
        for (Map.Entry<Integer, Integer> e : seen.entrySet()) {
            int b = e.getKey(), c = e.getValue();
            // Fewer times wins; on equal times the smaller badge wins.
            if (c < bestCount || (c == bestCount && b < best)) {
                best = b;
                bestCount = c;  // viz: better
            }
        }
        System.out.println(best + " " + bestCount);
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
