import java.io.*;
import java.util.*;

public class Main {
    static int[] leaveOrder(int n, long[] chits) {
        // Friends 1..n sit in a circle: a circular doubly linked list in two arrays.
        int[] nxt = new int[n + 1], prv = new int[n + 1];
        for (int p = 1; p <= n; p++) {
            nxt[p] = p % n + 1;
            prv[p] = (p - 2 + n) % n + 1;
        }
        int cur = 1;
        long r = n;
        int[] order = new int[n];
        for (int i = 0; i < n; i++) {
            // Counting k people from cur (cur says 1) lands m = (k - 1) mod r places ahead.
            // On a circle of r people, m places ahead is also r - m places back: walk the shorter way.
            long m = (chits[i] - 1) % r;
            if (m <= r - m) {
                for (long s = 0; s < m; s++) cur = nxt[cur];
            } else {
                for (long s = 0; s < r - m; s++) cur = prv[cur];
            }
            int victim = cur;  // viz: pick
            order[i] = victim;
            // Unlink the victim in O(1); the next round starts at the friend after it.
            int before = prv[victim], after = nxt[victim];
            nxt[before] = after;
            prv[after] = before;
            cur = after;
            r--;
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] chits = new long[n];
        for (int i = 0; i < n; i++) chits[i] = in.nextLong();
        int[] order = leaveOrder(n, chits);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(order[i]);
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
