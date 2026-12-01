import java.io.*;
import java.util.*;

public class Main {
    // Bug: the flag is set to true again at the start of every stencil row, and the
    // "break" only leaves that row. So a mismatch in an earlier row is forgotten, and
    // only the LAST stencil row decides. Sample 1 counts placements that fail on row 1.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), m = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        char[][] g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = br.readLine().trim().toCharArray();
        char[][] pat = new char[k][];
        for (int i = 0; i < k; i++) pat[i] = br.readLine().trim().toCharArray();
        long count = 0;
        for (int top = 0; top + k <= n; top++)
            for (int left = 0; left + k <= m; left++) {
                boolean ok = true;
                for (int i = 0; i < k; i++) {
                    ok = true;
                    for (int j = 0; j < k; j++) {
                        char p = pat[i][j];
                        if (p != '?' && p != g[top + i][left + j]) {
                            ok = false;
                            break;
                        }
                    }
                }
                if (ok) count++;
            }
        System.out.println(count);
    }
}
