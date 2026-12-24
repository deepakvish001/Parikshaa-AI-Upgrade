import java.io.*;
import java.util.*;

public class Main {
    // The largest total of one pallet.
    static long mostBricks(int n, int[] s) {
        int top = 0;
        for (int x : s) top = Math.max(top, x);
        long[] count = new long[top + 1], best = new long[top + 1];
        for (int x : s) count[x]++;
        long answer = 0;
        for (int v = 1; v <= top; v++) {
            if (count[v] == 0) continue;
            best[v] += v * count[v];  // viz: take
            answer = Math.max(answer, best[v]);
            for (int m = 2 * v; m <= top; m += v) best[m] = Math.max(best[m], best[v]);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n];
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(mostBricks(n, s));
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
