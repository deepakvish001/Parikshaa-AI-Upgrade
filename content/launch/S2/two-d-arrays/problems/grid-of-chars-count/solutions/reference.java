import java.io.*;
import java.util.*;

public class Main {
    // counts[k] is how many times letter number k (a = 0, b = 1, ...) appears in the whole grid.
    static int[] letterCounts(char[][] g) {
        int[] counts = new int[26];
        for (int r = 0; r < g.length; r++) {
            for (int c = 0; c < g[r].length; c++) {
                char ch = g[r][c];
                int k = ch - 'a';
                counts[k]++;  // viz: count
            }
        }
        return counts;
    }

    // Start from a, and move only on a strictly bigger count: a tie keeps the earlier letter.
    static int bestLetter(int[] counts) {
        int best = 0;
        for (int k = 1; k < 26; k++) {
            if (counts[k] > counts[best]) {
                best = k;  // viz: better
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        char[][] g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = in.next().toCharArray();
        int[] counts = letterCounts(g);
        int best = bestLetter(counts);
        System.out.println((char) ('a' + best) + " " + counts[best]);
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
