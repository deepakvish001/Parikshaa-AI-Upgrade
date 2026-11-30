import java.io.*;
import java.util.*;

public class Main {
    // The right template and formula, but everything is int: the counts, the position sums and the
    // answer. 1 garland of 2345 flowers of 1 kind already needs 2149201880 > 2147483647, and the
    // largest answers are about 1.3 * 10^15.
    static final int MAXC = 1000000;
    static int[] cnt = new int[MAXC + 1], pos = new int[MAXC + 1];

    static class FastReader {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st;

        String next() throws IOException {
            while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            return st.nextToken();
        }

        int nextInt() throws IOException {
            return Integer.parseInt(next());
        }
    }

    public static void main(String[] args) throws IOException {
        FastReader in = new FastReader();
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        int t = in.nextInt();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] c = new int[n + 1];
            int ans = 0;
            for (int j = 1; j <= n; j++) {
                int x = c[j] = in.nextInt();
                ans += cnt[x] * j - pos[x];
                cnt[x]++;
                pos[x] += j;
            }
            for (int j = 1; j <= n; j++) cnt[c[j]] = pos[c[j]] = 0;
            pw.println(ans);
        }
        pw.flush();
    }
}
