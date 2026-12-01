import java.io.*;
import java.util.*;

public class Main {
    // students[i] = {l, r}; the student is in the hall during [l, r], both minutes included.
    static int fewestRounds(long[][] students) {
        // Greedy by end: the student who leaves first decides when the next round must happen.
        Arrays.sort(students, (x, y) -> Long.compare(x[1], y[1]));
        long last = 0;  // minute of the latest round so far (0 means no round yet)
        int rounds = 0;
        for (long[] s : students) {
            long l = s[0], r = s[1];
            if (l <= last) {
                // Already in the hall at minute `last`: seen.
                continue;  // viz: seen
            }
            // Not seen yet: the latest moment that still catches this student is r.
            last = r;
            rounds += 1;  // viz: round
        }
        return rounds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[][] students = new long[n][2];
            for (int i = 0; i < n; i++) {
                students[i][0] = in.nextLong();
                students[i][1] = in.nextLong();
            }
            out.append(fewestRounds(students)).append('\n');
        }
        System.out.print(out);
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
