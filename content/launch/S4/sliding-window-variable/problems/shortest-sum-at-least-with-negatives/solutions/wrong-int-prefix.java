import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the prefix totals in int. With days near 10^9 the totals pass 2^31 - 1 and wrap
    // around, so p[j] - p[i] is wrong whenever the true block total is above 2^31 - 1 or the
    // wrapped totals break the order the deque relies on.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        int[] p = new int[n + 1];
        for (int i = 0; i < n; i++) p[i + 1] = p[i] + in.nextInt();
        int best = n + 1;
        ArrayDeque<Integer> dq = new ArrayDeque<>();
        for (int j = 0; j <= n; j++) {
            while (!dq.isEmpty() && p[j] - p[dq.peekFirst()] >= k) {
                best = Math.min(best, j - dq.pollFirst());
            }
            while (!dq.isEmpty() && p[dq.peekLast()] >= p[j]) dq.pollLast();
            dq.addLast(j);
        }
        System.out.println(best <= n ? best : -1);
    }
}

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
