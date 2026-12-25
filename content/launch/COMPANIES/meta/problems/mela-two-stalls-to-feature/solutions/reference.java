import java.io.*;
import java.util.*;

public class Main {
    // Stalls are 1..n. Return {score, i, j}, or {0, 0, 0} if no pair is allowed.
    static long[] bestPair(int n, int g, long c, long[] rating, int[] kind) {
        long top = Long.MIN_VALUE, other = Long.MIN_VALUE;
        int topKind = 0, topAt = 0, otherAt = 0;
        long[] best = {0, 0, 0};
        for (int j = g + 1; j <= n; j++) {
            int i = j - g;
            long key = rating[i] + c * i;
            if (kind[i] == topKind) {
                if (key > top) { top = key; topAt = i; }  // viz: add
            } else if (key > top) {
                other = top; otherAt = topAt;
                top = key; topKind = kind[i]; topAt = i;  // viz: add2
            } else if (key > other) {
                other = key; otherAt = i;  // viz: add3
            }
            long left = kind[j] != topKind ? top : other;
            int at = kind[j] != topKind ? topAt : otherAt;
            if (at != 0) {
                long score = left + rating[j] - c * j;  // viz: score
                if (best[1] == 0 || score > best[0]) best = new long[] {score, at, j};
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int g = in.nextInt();
        long c = in.nextLong();
        long[] rating = new long[n + 1];
        int[] kind = new int[n + 1];
        for (int i = 1; i <= n; i++) rating[i] = in.nextLong();
        for (int i = 1; i <= n; i++) kind[i] = in.nextInt();
        long[] best = bestPair(n, g, c, rating, kind);
        if (best[1] == 0) System.out.println("NONE");
        else System.out.println(best[0] + " " + best[1] + " " + best[2]);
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
