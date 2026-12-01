import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer("");
        int[] di = {-1, -1, -1, 0, 0, 1, 1, 1};
        int[] dj = {-1, 0, 1, -1, 1, -1, 0, 1};
        st = new StringTokenizer(br.readLine());
        int t = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            int m = Integer.parseInt(st.nextToken());
            char[][] g = new char[n][];
            for (int k = 0; k < n; k++) g[k] = br.readLine().trim().toCharArray();
            int count = 0;
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < m; j++) {
                    boolean ok = true;
                    for (int d = 0; d < 8; d++) {
                        int r = i + di[d], c = j + dj[d];
                        // g[-1] throws ArrayIndexOutOfBoundsException in Java: check first.
                        if (r < 0 || r >= n || c < 0 || c >= m) continue;
                        if (g[r][c] >= g[i][j]) ok = false;
                    }
                    if (ok) count++;                                           // viz: cell
                }
            }
            out.append(count).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
