import java.io.*;
import java.util.*;

public class Main {
    // sweets[i][j] is the stall in row i, column j. Return {best total, walks modulo 10^9+7}.
    static int[] bestWalks(int[][] sweets) {
        int m = sweets[0].length;
        int[] best = new int[m], ways = new int[m];
        Arrays.fill(best, -1);
        for (int i = 0; i < sweets.length; i++) {
            for (int j = 0; j < m; j++) {
                int top = best[j], number = ways[j];
                if (i == 0 && j == 0) {
                    top = 0;
                    number = 1;
                } else if (j > 0 && best[j - 1] > top) {
                    top = best[j - 1];
                    number = ways[j - 1];
                } else if (j > 0 && best[j - 1] == top) {
                    number = (number + ways[j - 1]) % 1000000007;
                }
                best[j] = top + sweets[i][j]; ways[j] = number;  // viz: stall
            }
        }
        return new int[] {best[m - 1], ways[m - 1]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] sweets = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) sweets[i][j] = in.nextInt();
        int[] answer = bestWalks(sweets);
        System.out.println(answer[0] + " " + answer[1]);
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
