import java.io.*;
import java.util.*;

public class Main {
    // floor holds r strings of 0 and 1. Return {lampsOn, row, column}.
    static int[] spotWalk(int r, int c, String[] floor, int sr, int sc, String way, int t) {
        int[][] lamp = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) lamp[i][j] = floor[i].charAt(j) - '0';
        int row = sr - 1, col = sc - 1;
        int down = way.charAt(0) == 'S' ? 1 : -1;
        int right = way.charAt(1) == 'E' ? 1 : -1;
        for (int move = 0; move < t; move++) {
            if (row + down < 0 || row + down >= r) down = -down;
            if (col + right < 0 || col + right >= c) right = -right;
            row += down;
            col += right;
            lamp[row][col] = 1 - lamp[row][col];  // viz: move
        }
        int on = 0;
        for (int[] line : lamp)
            for (int x : line) on += x;
        return new int[] {on, row + 1, col + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        int t = in.nextInt();
        int sr = in.nextInt();
        int sc = in.nextInt();
        String way = in.next();
        String[] floor = new String[r];
        for (int i = 0; i < r; i++) floor[i] = in.next();
        int[] answer = spotWalk(r, c, floor, sr, sc, way, t);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
