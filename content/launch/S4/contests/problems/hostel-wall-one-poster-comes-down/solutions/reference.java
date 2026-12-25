import java.io.*;
import java.util.*;

public class Main {
    // posters[i] is {r1, c1, r2, c2}, rows and columns from 1. Return {bare, number}.
    static int[] removeOne(int R, int C, int[][] posters) {
        int[][] diff = new int[R + 2][C + 2];
        for (int[] p : posters) {
            diff[p[0]][p[1]]++;
            diff[p[0]][p[3] + 1]--;
            diff[p[2] + 1][p[1]]--;
            diff[p[2] + 1][p[3] + 1]++;
        }
        int[][] single = new int[R + 1][C + 1];
        int[] column = new int[C + 1];
        int bare = 0;
        for (int r = 1; r <= R; r++) {
            int running = 0, marked = 0;
            for (int c = 1; c <= C; c++) {
                column[c] += diff[r][c];
                running += column[c];
                if (running == 0) bare++;
                if (running == 1) marked++;
                single[r][c] = single[r - 1][c] + marked;
            }
        }
        int best = -1, who = 0;
        for (int i = 0; i < posters.length; i++) {
            int r1 = posters[i][0], c1 = posters[i][1], r2 = posters[i][2], c2 = posters[i][3];
            int alone = single[r2][c2] - single[r2][c1 - 1] - single[r1 - 1][c2] + single[r1 - 1][c1 - 1];  // viz: ask
            if (alone > best) {
                best = alone;
                who = i + 1;
            }
        }
        return new int[] {bare + best, who};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt(), k = in.nextInt();
        int[][] posters = new int[k][4];
        for (int[] p : posters) {
            for (int j = 0; j < 4; j++) p[j] = in.nextInt();
        }
        int[] answer = removeOne(R, C, posters);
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
