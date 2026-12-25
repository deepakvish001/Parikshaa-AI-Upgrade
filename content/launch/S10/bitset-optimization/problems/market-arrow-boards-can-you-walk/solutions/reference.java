import java.io.*;
import java.util.*;

public class Main {
    static String canWalk(int n, int[][] arrows, int[][] questions) {
        Arrays.sort(arrows, (x, y) -> x[0] - y[0]);
        int q = questions.length;
        char[] answer = new char[q];
        long[][] bits = new long[n + 1][32];
        for (int start = 0; start < q; start += 2048) {
            int size = Math.min(2048, q - start);
            for (long[] row : bits) Arrays.fill(row, 0L);
            for (int j = 0; j < size; j++) bits[questions[start + j][0]][j / 64] |= 1L << (j % 64);
            for (int[] e : arrows) {
                long[] from = bits[e[0]], to = bits[e[1]];
                for (int w = 0; w < 32; w++) to[w] |= from[w];  // viz: arrow
            }
            for (int j = 0; j < size; j++)
                answer[start + j] = (bits[questions[start + j][1]][j / 64] >>> (j % 64) & 1) != 0 ? '1' : '0';
        }
        return new String(answer);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] arrows = new int[m][2], questions = new int[q][2];
        for (int i = 0; i < m; i++) {
            arrows[i][0] = in.nextInt();
            arrows[i][1] = in.nextInt();
        }
        for (int j = 0; j < q; j++) {
            questions[j][0] = in.nextInt();
            questions[j][1] = in.nextInt();
        }
        System.out.println(canWalk(n, arrows, questions));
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
