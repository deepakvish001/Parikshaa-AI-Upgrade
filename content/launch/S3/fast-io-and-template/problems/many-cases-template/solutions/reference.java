import java.io.*;
import java.util.*;

public class Main {
    // The contest template: a FastReader (BufferedReader + StringTokenizer), a loop over the t
    // garlands, 1 solve() per garland, and a PrintWriter flushed once at the end. Flower j of kind
    // x adds k * j - s, where k earlier flowers of kind x stand at positions adding up to s. cnt and
    // pos are made once; after a garland we clear only the kinds it used. The answer reaches about
    // 1.3 * 10^15, so it is long, and so is pos.
    static final int MAXC = 1000000;
    static long[] cnt = new long[MAXC + 1], pos = new long[MAXC + 1];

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

    static void solve(FastReader in, PrintWriter pw) throws IOException {
        int n = in.nextInt();
        int[] c = new int[n + 1];
        long ans = 0;
        for (int j = 1; j <= n; j++) {
            c[j] = in.nextInt();
            int x = c[j];
            long k = cnt[x], s = pos[x];
            ans += k * j - s;                                                  // viz: add
            cnt[x] = k + 1;
            pos[x] = s + j;
        }
        for (int j = 1; j <= n; j++) cnt[c[j]] = pos[c[j]] = 0;   // reset only what we used
        pw.println(ans);                                                       // viz: answer
    }

    public static void main(String[] args) throws IOException {
        FastReader in = new FastReader();
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        int t = in.nextInt();
        while (t-- > 0) solve(in, pw);
        pw.flush();
    }
}
