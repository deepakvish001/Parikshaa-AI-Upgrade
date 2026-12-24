import java.io.*;
import java.util.*;

public class Main {
    static int mostKilos(int[][] kg) {
        int[] best = kg[0].clone();
        int m = best.length;
        for (int i = 1; i < kg.length; i++) {
            int[] nxt = new int[m];
            for (int j = 0; j < m; j++) {
                int above = best[j];
                if (j > 0) above = Math.max(above, best[j - 1]);
                if (j + 1 < m) above = Math.max(above, best[j + 1]);
                nxt[j] = kg[i][j] + above;  // viz: pick
            }
            best = nxt;
        }
        int answer = 0;
        for (int x : best) answer = Math.max(answer, x);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] kg = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) kg[i][j] = in.nextInt();
        System.out.println(mostKilos(kg));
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
