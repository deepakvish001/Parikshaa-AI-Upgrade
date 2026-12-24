import java.io.*;
import java.util.*;

public class Main {
    // each report is {len, start, end, best} of one block, in order
    static long longestStretch(int[][] reports) {
        long run = 0, answer = 0;
        for (int[] r : reports) {
            answer = Math.max(answer, Math.max(run + r[1], r[3]));  // viz: join
            run = r[1] == r[0] ? run + r[0] : r[2];
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[][] reports = new int[m][4];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < 4; j++) reports[i][j] = in.nextInt();
        }
        System.out.println(longestStretch(reports));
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
