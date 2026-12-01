import java.io.*;
import java.util.*;

public class Main {
    // Subtract the target from every match day: a stretch has average >= target exactly when its sum
    // of (r - target) is >= 0, that is, when P[j] >= P[i] for prefix sums P. We want the widest such
    // pair i < j. Only prefix positions lower than everything before them can be the best start;
    // they form a falling stack. Then j walks from the right end and pops every start it can use.
    static int longestStretch(long[] r, long target) {
        int n = r.length;
        long[] p = new long[n + 1];
        for (int i = 0; i < n; i++) p[i + 1] = p[i] + r[i] - target;
        int[] st = new int[n + 1];
        int top = 0;
        for (int i = 0; i <= n; i++) {
            if (top == 0 || p[i] < p[st[top - 1]]) {
                st[top++] = i;  // viz: push
            }
        }
        int best = 0;
        for (int j = n; j >= 1; j--) {
            while (top > 0 && p[st[top - 1]] <= p[j]) {
                int i = st[--top];
                best = Math.max(best, j - i);  // viz: match
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long target = in.nextLong();
        long[] r = new long[n];
        for (int i = 0; i < n; i++) r[i] = in.nextLong();
        System.out.println(longestStretch(r, target));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
