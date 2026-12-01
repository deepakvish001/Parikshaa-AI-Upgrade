import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // The set keeps each roll number once, and "is r there?" costs O(1) on average.
        // Roll numbers are at most 10^9, so x + 1 is at most 10^9 + 1 and still fits in an int.
        HashSet<Integer> have = new HashSet<>(2 * n);
        for (int i = 0; i < n; i++) have.add(in.nextInt());
        int best = 0;
        // Loop over the set, not the list: a repeated roll number must not be counted twice.
        for (int x : have) {
            // x starts a run only when x - 1 is missing.
            if (!have.contains(x - 1)) {
                int y = x;  // viz: start
                while (have.contains(y + 1)) {
                    y++;  // viz: extend
                }
                int length = y - x + 1;
                best = Math.max(best, length);  // viz: best
            }
        }
        System.out.println(best);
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
