import java.io.*;
import java.util.*;

public class Main {
    // noise[i][j] is the noise of room j on evening i. Return the smallest total.
    static long leastNoise(int[][] noise) {
        long best = 0, second = 0;
        int room = -1;
        for (int[] row : noise) {
            long low = Long.MAX_VALUE, low2 = Long.MAX_VALUE;
            int at = -1;
            for (int j = 0; j < row.length; j++) {
                long total = row[j] + (j == room ? second : best);  // viz: seat
                if (total < low) {
                    low2 = low;
                    low = total;
                    at = j;
                } else if (total < low2) {
                    low2 = total;
                }
            }
            best = low;
            second = low2;
            room = at;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] noise = new int[n][m];
        for (int[] row : noise)
            for (int j = 0; j < m; j++) row[j] = in.nextInt();
        System.out.println(leastNoise(noise));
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
