import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // bal = boys minus girls in s[0..i], always between -n and n. A group s[l..r] is even
        // exactly when the balance after r equals the balance before l. The keys are small
        // integers, so an array with an offset of n is the map: first[bal + n] = the first index
        // with that balance, or NONE. The empty start has balance 0 at index -1.
        final int NONE = Integer.MIN_VALUE;
        int[] first = new int[2 * n + 1];
        Arrays.fill(first, NONE);
        first[0 + n] = -1;
        int bal = 0;
        int best = 0, start = 0;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == 'B') {
                bal += 1;
            } else {
                bal -= 1;
            }
            if (first[bal + n] != NONE) {
                int length = i - first[bal + n];  // viz: seen
                // strictly longer only: on a tie the earlier group (found first) stays
                if (length > best) {
                    best = length;
                    start = first[bal + n] + 2;  // viz: better
                }
            } else {
                first[bal + n] = i;  // viz: new
            }
        }
        System.out.println(best + " " + start);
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
