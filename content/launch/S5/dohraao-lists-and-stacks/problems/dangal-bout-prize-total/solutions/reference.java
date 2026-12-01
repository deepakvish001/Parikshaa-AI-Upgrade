import java.io.*;
import java.util.*;

public class Main {
    static long minPrize(int[] s) {
        // The stack keeps the wrestlers that still wait for a stronger neighbour on the right.
        // From bottom to top their strengths go strictly down. An int array with a top index.
        int[] stk = new int[s.length];
        int top = 0;
        long total = 0;  // up to (n - 1) * 10^6, about 10^11: needs 64 bits
        for (int x : s) {
            // Every waiting wrestler that is not stronger than x can lose now.
            while (top > 0 && stk[top - 1] <= x) {
                top--;
                // The popped wrestler loses to the weaker of its two stronger neighbours.
                int cost = top == 0 ? x : Math.min(stk[top - 1], x);
                total += cost;  // viz: lose
            }
            stk[top++] = x;  // viz: wait
        }
        // Nobody stronger comes from the right any more: each top loses to the one below it.
        while (top > 1) {
            top--;
            int cost = stk[top - 1];
            total += cost;  // viz: tail
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(minPrize(s));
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
