import java.io.*;
import java.util.*;

public class Main {
    // Return the largest number of picked matches.
    static int longestChain(int[] scores, int d) {
        java.util.TreeMap<Long, Integer> length = new java.util.TreeMap<>();
        int best = 0;
        for (int x : scores) {
            int now = length.getOrDefault((long) x - d, 0) + 1;
            length.put((long) x, now);  // viz: put
            best = Math.max(best, now);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] scores = new int[n];
        for (int i = 0; i < n; i++) scores[i] = in.nextInt();
        System.out.println(longestChain(scores, d));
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
