import java.io.*;
import java.util.*;

public class Main {
    // Mistake: reads every row as r, r + cycle, r + 2 cycle, ... and forgets that a middle row is
    // visited twice in each cycle, on the way down and on the way back up.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder res = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int k = Integer.parseInt(st.nextToken());
            String s = st.nextToken();
            int n = s.length();
            if (k == 1 || k >= n) {
                res.append(s).append('\n');
                continue;
            }
            int cycle = 2 * k - 2;
            StringBuilder out = new StringBuilder();
            for (int r = 0; r < k; r++)
                for (int j = r; j < n; j += cycle) out.append(s.charAt(j));
            res.append(out).append('\n');
        }
        System.out.print(res);
    }
}
