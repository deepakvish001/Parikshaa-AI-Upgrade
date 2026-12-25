import java.io.*;
import java.util.*;

public class Main {
    static long[] move(long[][] table, long[] boards) {
        long[] result = new long[5];
        for (int w = 0; w < 5; w++)
            for (long rest = boards[w]; rest != 0; rest &= rest - 1) {
                long[] row = table[w * 64 + Long.numberOfTrailingZeros(rest)];
                for (int x = 0; x < 5; x++) result[x] |= row[x];
            }
        return result;
    }

    static int[] afterArrows(int n, int[][] arrows, long[][] questions) {
        long[][][] levels = new long[60][n][5];
        for (int[] e : arrows) levels[0][e[0] - 1][(e[1] - 1) / 64] |= 1L << ((e[1] - 1) % 64);
        for (int b = 1; b < 60; b++)
            for (int i = 0; i < n; i++) levels[b][i] = move(levels[b - 1], levels[b - 1][i]);
        int[] answers = new int[questions.length];
        for (int j = 0; j < questions.length; j++) {
            int s = (int) questions[j][0] - 1;
            long k = questions[j][1];
            long[] boards = new long[5];
            boards[s / 64] = 1L << (s % 64);
            for (int b = 0; b < 60; b++)
                if ((k >>> b & 1) != 0) boards = move(levels[b], boards);  // viz: jump
            for (long word : boards) answers[j] += Long.bitCount(word);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] arrows = new int[m][2];
        for (int i = 0; i < m; i++) {
            arrows[i][0] = in.nextInt();
            arrows[i][1] = in.nextInt();
        }
        long[][] questions = new long[q][2];
        for (int j = 0; j < q; j++) {
            questions[j][0] = in.nextInt();
            questions[j][1] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int x : afterArrows(n, arrows, questions)) out.append(x).append('\n');
        System.out.print(out);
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
