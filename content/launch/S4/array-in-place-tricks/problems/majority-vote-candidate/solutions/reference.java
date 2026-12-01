import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        // Pass 1 (Boyer-Moore vote): pair off 2 different votes and cancel them. A candidate with
        // more than half the votes cannot be cancelled away, so if a majority exists, it survives.
        int cand = 0, count = 0;
        for (int i = 0; i < n; i++) {
            int x = v[i];
            if (count == 0) {
                cand = x;
                count = 1;  // viz: new
            } else if (x == cand) {
                count++;  // viz: same
            } else {
                count--;  // viz: other
            }
        }
        // Pass 2 (verify): the survivor is only a guess. Count its real votes.
        int votes = 0;
        for (int x : v)
            if (x == cand) votes++;
        int ans = (2L * votes > n) ? cand : -1;  // viz: verify
        System.out.println(ans);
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
