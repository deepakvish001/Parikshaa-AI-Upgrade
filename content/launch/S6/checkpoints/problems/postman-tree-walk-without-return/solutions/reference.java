import java.io.*;
import java.util.*;

public class Main {
    // up[i] for i = 2..n; letters is a list of house numbers.
    static int shortestWalk(int n, int[] up, int[] letters) {
        int[] depth = new int[n + 1];
        for (int i = 2; i <= n; i++) depth[i] = depth[up[i]] + 1;
        boolean[] needed = new boolean[n + 1];
        int deepest = 0;
        for (int h : letters) {
            needed[h] = true;
            deepest = Math.max(deepest, depth[h]);
        }
        int lanes = 0;
        for (int v = n; v >= 2; v--)
            if (needed[v]) {  // viz: up
                needed[up[v]] = true;
                lanes++;
            }
        return 2 * lanes - deepest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] up = new int[n + 1], letters = new int[k];
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        for (int i = 0; i < k; i++) letters[i] = in.nextInt();
        System.out.println(shortestWalk(n, up, letters));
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
