import java.io.*;
import java.util.*;

public class Main {
    static char[][] rotateRight(char[][] g) {
        int n = g.length, m = g[0].length;
        char[][] res = new char[m][n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++) res[i][j] = g[n - 1 - j][i];
        return res;
    }

    // Bug: net = (R - L) % 4. In Java the % of a negative number is negative, so with
    // more L than R the loop "for t < net" never runs: sample 3 (net -5) prints the
    // board unturned instead of 3 turns clockwise.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        Integer.parseInt(st.nextToken());
        Integer.parseInt(st.nextToken());
        char[][] g = new char[n][];
        for (int i = 0; i < n; i++) g[i] = br.readLine().trim().toCharArray();
        String cmds = br.readLine().trim();
        int r = 0, l = 0;
        for (int k = 0; k < cmds.length(); k++) {
            if (cmds.charAt(k) == 'R') r++;
            else l++;
        }
        int net = (r - l) % 4;
        for (int t = 0; t < net; t++) g = rotateRight(g);
        StringBuilder out = new StringBuilder();
        for (char[] row : g) out.append(row).append('\n');
        System.out.print(out);
    }
}
