import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String[] names = {"misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"};
        int n = in.nextInt(), q = in.nextInt();
        // pre[i][k] = how many of the entries 1..i have category k + 1; pre[0] is all zeros
        int[][] pre = new int[n + 1][6];
        for (int i = 1; i <= n; i++) {
            int c = in.nextInt();
            System.arraycopy(pre[i - 1], 0, pre[i], 0, 6);
            pre[i][c - 1]++;   // viz: entry
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            int[] cnts = new int[6];
            for (int k = 0; k < 6; k++) cnts[k] = pre[r][k] - pre[l - 1][k];
            int best = 0;
            for (int k = 1; k < 6; k++)
                if (cnts[k] > cnts[best]) best = k;   // strict: a tie keeps the smaller category
            out.append(names[best]).append(' ').append(cnts[best]).append('\n');   // viz: query
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
