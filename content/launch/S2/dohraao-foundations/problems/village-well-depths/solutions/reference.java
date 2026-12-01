import java.io.*;
import java.util.*;

public class Main {
    static final int MAX_DEPTH = 1000000;
    // cnt[v]: how many wells of depth v we have already walked past in this test.
    static int[] cnt = new int[MAX_DEPTH + 1];

    static long countPairs(int[] depths, long d) {
        long ans = 0;
        for (int k = 0; k < depths.length; k++) {
            int x = depths[k];
            long need = d - x;  // the partner depth that makes x + need == d
            long found = 0;
            if (need >= 0 && need <= MAX_DEPTH) {
                found = cnt[(int) need];  // only earlier wells are in cnt, so i < j and no well pairs with itself
            }
            ans += found;
            cnt[x] += 1;  // viz: add
        }
        // Reset only the boxes this test touched, so the next test starts clean.
        for (int x : depths) cnt[x] = 0;
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long d = in.nextLong();
            int[] depths = new int[n];
            for (int k = 0; k < n; k++) depths[k] = in.nextInt();
            out.append(countPairs(depths, d)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
