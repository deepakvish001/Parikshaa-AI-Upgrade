import java.io.*;
import java.util.*;

// Bug: takes pre[r] - pre[l] instead of pre[r] - pre[l - 1], so the entry l itself is left out.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String[] names = {"misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"};
        int n = in.nextInt(), q = in.nextInt();
        int[][] pre = new int[n + 1][6];
        for (int i = 1; i <= n; i++) {
            int c = in.nextInt();
            System.arraycopy(pre[i - 1], 0, pre[i], 0, 6);
            pre[i][c - 1]++;
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            int best = 0, bestCnt = -1;
            for (int k = 0; k < 6; k++) {
                int cnt = pre[r][k] - pre[l][k];
                if (cnt > bestCnt) { bestCnt = cnt; best = k; }
            }
            out.append(names[best]).append(' ').append(bestCnt).append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
