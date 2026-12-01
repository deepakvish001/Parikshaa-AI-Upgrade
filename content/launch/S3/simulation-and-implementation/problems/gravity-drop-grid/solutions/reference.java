import java.io.*;
import java.util.*;

public class Main {
    static char[][] g;
    static int n, m;

    // Column c from the bottom up: land is the lowest row the next pebble can reach.
    static void settle(int c) {
        int land = n - 1;
        for (int r = n - 1; r >= 0; r--) {
            if (g[r][c] == '#') {
                land = r - 1;                                                  // viz: peg
            } else if (g[r][c] == '*') {
                g[r][c] = '.';
                g[land][c] = '*';
                land--;                                                        // viz: fall
            }
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        n = Integer.parseInt(st.nextToken());
        m = Integer.parseInt(st.nextToken());
        g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = br.readLine().trim().toCharArray();
        for (int c = 0; c < m; c++) settle(c);
        StringBuilder out = new StringBuilder(n * (m + 1));
        for (int r = 0; r < n; r++) out.append(g[r]).append('\n');
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
