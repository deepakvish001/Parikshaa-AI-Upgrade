import java.io.*;
import java.util.*;

public class Main {
    // returns {shortest length, number of different shortest garlands mod 1e9+7}
    static int[] countGarlands(String a, String b) {
        int mod = 1000000007;
        int m = b.length();
        int[] len = new int[m + 1];
        int[] ways = new int[m + 1];
        for (int j = 0; j <= m; j++) { len[j] = j; ways[j] = 1; }
        for (int i = 1; i <= a.length(); i++) {
            int dl = len[0], dw = ways[0];
            len[0] = i;
            for (int j = 1; j <= m; j++) {
                int ul = len[j], uw = ways[j];
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    len[j] = dl + 1;
                    ways[j] = dw;
                } else if (ul < len[j - 1]) {
                    len[j] = ul + 1;
                } else if (len[j - 1] < ul) {
                    len[j] = len[j - 1] + 1;
                    ways[j] = ways[j - 1];
                } else {
                    len[j] = ul + 1;
                    ways[j] = (uw + ways[j - 1]) % mod;
                }
                dl = ul;
                dw = uw;
            }
            int total = ways[m];  // viz: row
        }
        return new int[] {len[m], ways[m]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String a = in.next();
        String b = in.next();
        int[] answer = countGarlands(a, b);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
