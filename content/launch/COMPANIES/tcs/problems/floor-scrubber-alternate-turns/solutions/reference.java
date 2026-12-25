import java.io.*;
import java.util.*;

public class Main {
    // floor holds r strings. Return {cleaned, row, column}, numbered from 1.
    static int[] scrub(String[] floor) {
        int r = floor.length, c = floor[0].length();
        char[][] grid = new char[r][];
        for (int i = 0; i < r; i++) grid[i] = floor[i].toCharArray();
        int[] dy = {0, 1, 0, -1}, dx = {1, 0, -1, 0};
        int row = 0, col = 0, face = 0, side = 1, cleaned = 1;
        grid[0][0] = 'o';
        while (true) {
            int[] turns = {0, side, 4 - side};
            int turn = -1, way = 0, y = 0, x = 0;
            for (int t : turns) {
                way = (face + t) % 4;
                y = row + dy[way];
                x = col + dx[way];
                if (y >= 0 && y < r && x >= 0 && x < c && grid[y][x] == '.') {
                    turn = t;
                    break;
                }
            }
            if (turn < 0) break;
            if (turn != 0) side = 4 - turn;
            row = y;
            col = x;
            face = way;
            cleaned++;
            grid[row][col] = 'o';  // viz: move
        }
        return new int[] {cleaned, row + 1, col + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        in.nextInt();
        String[] floor = new String[r];
        for (int i = 0; i < r; i++) floor[i] = in.next();
        int[] answer = scrub(floor);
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
