import java.io.*;
import java.util.*;

public class Main {
    // counters[i][j] is {rent, comfort} of item j at counter i.
    static int chooseKit(int B, int[][][] counters) {
        int[] best = new int[B + 1];
        Arrays.fill(best, -1);
        best[0] = 0;
        for (int[][] items : counters) {
            int[] fresh = new int[B + 1];
            Arrays.fill(fresh, -1);
            for (int[] it : items)
                for (int s = it[0]; s <= B; s++)
                    if (best[s - it[0]] >= 0) fresh[s] = Math.max(fresh[s], best[s - it[0]] + it[1]);
            best = fresh;  // viz: counter
        }
        int answer = -1;
        for (int v : best) answer = Math.max(answer, v);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt(), B = in.nextInt();
        int[][][] counters = new int[c][][];
        for (int i = 0; i < c; i++) {
            int k = in.nextInt();
            counters[i] = new int[k][2];
            for (int j = 0; j < k; j++) {
                counters[i][j][0] = in.nextInt();
                counters[i][j][1] = in.nextInt();
            }
        }
        System.out.println(chooseKit(B, counters));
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
