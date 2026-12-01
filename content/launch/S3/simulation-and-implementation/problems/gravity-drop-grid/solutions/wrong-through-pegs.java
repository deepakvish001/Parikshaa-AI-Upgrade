import java.io.*;
import java.util.*;

public class Main {
    // Bug: counts the pebbles of a column and stacks them in the lowest cells that are not
    // pegs, as if pebbles could pass through a peg. A pebble resting on a peg falls past it:
    // in column 2 of sample 1 (* # . *) it prints . # * * instead of * # . *.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        char[][] g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = br.readLine().trim().toCharArray();
        for (int c = 0; c < m; c++) {
            int stones = 0;
            for (int r = 0; r < n; r++)
                if (g[r][c] == '*') {
                    stones++;
                    g[r][c] = '.';
                }
            for (int r = n - 1; r >= 0 && stones > 0; r--)
                if (g[r][c] == '.') {
                    g[r][c] = '*';
                    stones--;
                }
        }
        StringBuilder out = new StringBuilder();
        for (int r = 0; r < n; r++) out.append(g[r]).append('\n');
        System.out.print(out);
    }
}
