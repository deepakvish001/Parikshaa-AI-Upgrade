import java.io.*;
import java.util.*;

public class Main {
    // Return 26 numbers: box k is how many times letter number k (a = 0, b = 1, ...)
    // appears in the whole grid g.
    static int[] letterCounts(char[][] g) {
        int[] counts = new int[26];
        // TODO: your code here
        return counts;
    }

    // Return the letter number with the biggest count. On a tie, the earlier letter.
    static int bestLetter(int[] counts) {
        // TODO: your code here
        return 0;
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
