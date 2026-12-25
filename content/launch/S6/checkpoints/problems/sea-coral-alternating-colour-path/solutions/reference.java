import java.io.*;
import java.util.*;

public class Main {
    // bud i has colour.charAt(i - 1); parent[i] is the parent of bud i.
    static int longestSwim(int n, String colour, int[] parent) {
        int[] down = new int[n + 1];
        Arrays.fill(down, 1);
        int best = 1;
        for (int i = n; i > 1; i--) {
            int p = parent[i];
            if (colour.charAt(i - 1) != colour.charAt(p - 1)) {
                best = Math.max(best, down[p] + down[i]);
                down[p] = Math.max(down[p], down[i] + 1);  // viz: join
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String colour = in.next();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        System.out.println(longestSwim(n, colour, parent));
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
