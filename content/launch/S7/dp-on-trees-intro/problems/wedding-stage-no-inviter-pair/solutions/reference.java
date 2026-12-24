import java.io.*;
import java.util.*;

public class Main {
    // inviter[i] for i = 2..n, joy[i] for i = 1..n.
    static long bestStage(int n, int[] inviter, int[] joy) {
        long[] sit = new long[n + 1];
        long[] stand = new long[n + 1];
        for (int g = 1; g <= n; g++) sit[g] = joy[g];
        for (int g = n; g >= 2; g--) {
            int p = inviter[g];
            sit[p] += stand[g];
            stand[p] += Math.max(sit[g], stand[g]);  // viz: merge
        }
        return Math.max(sit[1], stand[1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] joy = new int[n + 1];
        int[] inviter = new int[n + 1];
        for (int i = 1; i <= n; i++) joy[i] = in.nextInt();
        for (int i = 2; i <= n; i++) inviter[i] = in.nextInt();
        System.out.println(bestStage(n, inviter, joy));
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
