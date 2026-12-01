import java.io.*;
import java.util.*;

public class Main {
    // res[i][j] = g[n - 1 - j][i]: a quarter turn clockwise; n x m becomes m x n.
    static char[][] rotateRight(char[][] g) {
        int n = g.length, m = g[0].length;
        char[][] res = new char[m][n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++) res[i][j] = g[n - 1 - j][i];
        return res;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int m = Integer.parseInt(st.nextToken());
        int q = Integer.parseInt(st.nextToken());
        char[][] g = new char[n][];
        for (int i = 0; i < n; i++) g[i] = br.readLine().trim().toCharArray();
        String cmds = br.readLine().trim();
        // L is -1, and -1 = 3 (mod 4): adding 3 keeps turn from going negative.
    int turn = 0;
        for (int k = 0; k < q; k++) {
            char c = cmds.charAt(k);
            turn = (turn + (c == 'R' ? 1 : 3)) % 4;                           // viz: cmd
        }
        for (int t = 0; t < turn; t++) {
            g = rotateRight(g);
            int rows = g.length;                                               // viz: turn
        }
        StringBuilder out = new StringBuilder();
        for (char[] row : g) out.append(row).append('\n');
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);                                                         // viz: answer
        pw.flush();
    }
}
