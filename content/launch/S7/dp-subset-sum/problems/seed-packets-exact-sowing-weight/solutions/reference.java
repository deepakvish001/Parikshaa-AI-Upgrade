import java.io.*;
import java.util.*;

public class Main {
    // Return true if some packets weigh exactly t.
    static boolean canSow(int n, int t, int[] w) {
        boolean[] can = new boolean[t + 1];
        can[0] = true;
        for (int x : w) {
            for (int s = t; s >= x; s--) {
                can[s] = can[s] || can[s - x];  // viz: add
            }
        }
        return can[t];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(canSow(n, t, w) ? "yes" : "no");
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
