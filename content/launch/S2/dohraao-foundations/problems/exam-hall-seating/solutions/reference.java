import java.io.*;
import java.util.*;

public class Main {
    // Side-by-side pairs in one row: seats j and j + 1 both taken.
    static int rowPairs(String row) {
        int pairs = 0;
        for (int j = 0; j + 1 < row.length(); j++)
            if (row.charAt(j) == 'S' && row.charAt(j + 1) == 'S') pairs++;
        return pairs;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        String[] hall = new String[r];
        for (int i = 0; i < r; i++) hall[i] = in.next();
        long total = 0;
        int bestRow = 1, bestPairs = -1;
        for (int i = 0; i < r; i++) {
            int p = rowPairs(hall[i]);
            total += p;  // viz: row
            if (p > bestPairs) {  // strict >, so the first row wins a tie
                bestPairs = p;
                bestRow = i + 1;  // viz: best
            }
        }
        System.out.println(total + " " + bestRow);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
