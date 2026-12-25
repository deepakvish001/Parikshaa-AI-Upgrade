import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long gather(int[] at, int rings, int post, long[] one, long[] two) {
        long cost = 0;
        for (int i = rings - 1; i >= 0; i--) {
            int here = at[i];  // viz: ring
            if (here == post) continue;
            if ((post - here + 3) % 3 == 1) cost += 1 + two[i];
            else cost += 2 + one[i] + two[i];
            post = (here + 2) % 3;
        }
        return cost % MOD;
    }

    // Return the smallest number of moves from s to t, modulo 1000000007.
    static long ringMoves(String s, String t) {
        int n = s.length();
        long[] one = new long[n + 1], two = new long[n + 1];
        for (int m = 1; m <= n; m++) {
            one[m] = (2 * two[m - 1] + 1) % MOD;
            two[m] = (2 * two[m - 1] + one[m - 1] + 2) % MOD;
        }
        int[] now = new int[n], goal = new int[n], mirrored = new int[n];
        for (int i = 0; i < n; i++) {
            now[i] = s.charAt(i) - 'A';
            goal[i] = t.charAt(i) - 'A';
            mirrored[i] = (3 - goal[i]) % 3;
        }
        int top = n - 1;
        while (top >= 0 && now[top] == goal[top]) top--;
        if (top < 0) return 0;
        int start = now[top];
        int steps = (goal[top] - start + 3) % 3, other = (start + 2) % 3;
        long first = gather(now, top, other, one, two);
        if (steps == 1) return (first + 1 + gather(mirrored, top, (3 - other) % 3, one, two)) % MOD;
        return (first + 2 + one[top] + gather(mirrored, top, (3 - start) % 3, one, two)) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String s = in.next(), t = in.next();
            out.append(ringMoves(s, t)).append('\n');
        }
        System.out.print(out);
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
