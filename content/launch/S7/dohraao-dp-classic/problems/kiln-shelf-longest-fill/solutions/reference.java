import java.io.*;
import java.util.*;

public class Main {
    static int longestFill(int L, int[] w) {
        boolean[] can = new boolean[L + 1];
        can[0] = true;
        int best = 0;
        for (int x : w) {
            for (int t = L; t >= x; t--)
                if (can[t - x]) can[t] = true;
            for (int t = best; t <= L; t++)
                if (can[t]) best = t;  // viz: pot
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(longestFill(L, w));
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
