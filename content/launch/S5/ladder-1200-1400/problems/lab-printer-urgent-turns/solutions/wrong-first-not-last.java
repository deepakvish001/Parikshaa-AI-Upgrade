import java.io.*;
import java.util.*;

public class Main {
    // Jobs of the highest urgency left are printed next, in circle order, starting just after the
    // last printed job. Lower jobs only rotate, so the circle order never changes.
    // After an urgency is done, remembers the first printed job of it instead of the last one.
    static int[] printTurns(int[] u) {
        int n = u.length;
        // sort keys: urgency high first, then position; packed into one long for a fast sort
        long[] key = new long[n];
        for (int i = 0; i < n; i++) key[i] = (long) (2000000 - u[i]) * 1000000L + i;
        Arrays.sort(key);
        int[] order = new int[n];
        for (int i = 0; i < n; i++) order[i] = (int) (key[i] % 1000000L);
        int[] turn = new int[n];
        int t = 0, last = -1;  // position of the last printed job; the queue front is just after it
        for (int s = 0; s < n;) {
            int e = s;
            while (e < n && u[order[e]] == u[order[s]]) e++;
            int m = e - s, k = 0;
            while (k < m && order[s + k] <= last) k++;  // the first job of this level after the last printed one
            for (int r = 0; r < m; r++) {
                int j = order[s + (k + r) % m];
                t++;
                turn[j] = t;
            }
            last = order[s + k];
            s = e;
        }
        return turn;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] u = new int[n];
        for (int i = 0; i < n; i++) u[i] = in.nextInt();
        int[] turn = printTurns(u);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(turn[i]);
        }
        System.out.println(out);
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
