import java.io.*;
import java.util.*;

// Counts a pot when no neighbour is TALLER, so a pot as tall as a neighbour also counts.
// The statement asks for strictly taller than every neighbour: a tie is not sunny.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int[] di = {-1, -1, -1, 0, 0, 1, 1, 1};
        int[] dj = {-1, 0, 1, -1, 1, -1, 0, 1};
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            int m = Integer.parseInt(st.nextToken());
            char[][] g = new char[n][];
            for (int k = 0; k < n; k++) g[k] = br.readLine().trim().toCharArray();
            int count = 0;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) {
                    boolean ok = true;
                    for (int d = 0; d < 8; d++) {
                        int r = i + di[d], c = j + dj[d];
                        if (r < 0 || r >= n || c < 0 || c >= m) continue;
                        if (g[r][c] > g[i][j]) ok = false;
                    }
                    if (ok) count++;
                }
            out.append(count).append('\n');
        }
        System.out.print(out);
    }
}
