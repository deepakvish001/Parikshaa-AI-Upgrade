import java.io.*;
import java.util.*;

public class Main {
    static int longestSumRun(int[] scores) {
        int n = scores.length;
        int[][] length = new int[n][n];
        int best = 0;
        for (int k = 2; k < n; k++) {
            int i = 0, j = k - 1;
            int target = scores[k];
            while (i < j) {
                int total = scores[i] + scores[j];
                if (total < target) i++;
                else if (total > target) j--;
                else {
                    int size = length[j][k] = Math.max(length[i][j], 2) + 1;  // viz: grow
                    if (size > best) best = size;
                    i++;
                    j--;
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] scores = new int[n];
        for (int i = 0; i < n; i++) scores[i] = in.nextInt();
        System.out.println(longestSumRun(scores));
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
