import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        // p[j] = a[0] + ... + a[j - 1], the total of the first j days; p[0] = 0.
        // The block of days i + 1 .. j totals p[j] - p[i].
        long[] p = new long[n + 1];
        for (int i = 0; i < n; i++) p[i + 1] = p[i] + in.nextLong();
        int best = n + 1;                          // n + 1 means "no block found yet"
        ArrayDeque<Integer> dq = new ArrayDeque<>();   // candidate starts, p[i] strictly increasing
        for (int j = 0; j <= n; j++) {
            // The oldest start already reaches K with end j: record it and drop it.
            while (!dq.isEmpty() && p[j] - p[dq.peekFirst()] >= k) {
                int i = dq.pollFirst();
                best = Math.min(best, j - i);   // viz: front
            }
            // A start with p[i] >= p[j] can never beat start j again.
            while (!dq.isEmpty() && p[dq.peekLast()] >= p[j]) {
                dq.pollLast();   // viz: back
            }
            dq.addLast(j);   // viz: push
        }
        System.out.println(best <= n ? best : -1);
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
