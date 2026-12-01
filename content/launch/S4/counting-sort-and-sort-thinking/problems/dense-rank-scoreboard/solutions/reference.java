import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        // Pack (score, position) into 1 long: score * n + position. Sorting the longs sorts by score,
        // and position = key % n tells us the team. Up to 10^9 * 2 * 10^5, so long, not int.
        long[] key = new long[n];
        for (int i = 0; i < n; i++) key[i] = (long) s[i] * n + i;
        Arrays.sort(key);
        int[] ans = new int[n];
        int rank = 0, prev = -1;  // scores are at least 0, so the first team always starts a new score
        // The array is sorted from the lowest score, so walk it from the end: highest score first.
        for (int t = n - 1; t >= 0; t--) {
            int score = (int) (key[t] / n), i = (int) (key[t] % n);
            if (score != prev) {
                rank++;
                prev = score;  // viz: newrank
            }
            ans[i] = rank;  // viz: give
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        sb.append('\n');
        System.out.print(sb);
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
