import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the number of pairs in int. With 2 * 10^5 students the count can reach about
    // 2 * 10^10, which passes 2^31 - 1 and wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        Arrays.sort(h);
        long[] vals = new long[n];
        int[] cnts = new int[n];
        int m = 0;
        for (long x : h) {
            if (m > 0 && vals[m - 1] == x) cnts[m - 1]++;
            else { vals[m] = x; cnts[m] = 1; m++; }
        }
        int ans = 0;
        if (k == 0) {
            for (int t = 0; t < m; t++) ans += cnts[t] * (cnts[t] - 1) / 2;
        } else {
            int j = 0;
            for (int i = 0; i < m; i++) {
                long want = vals[i] + k;
                while (j < m && vals[j] < want) j++;
                if (j < m && vals[j] == want) ans += cnts[i] * cnts[j];
            }
        }
        System.out.println(ans);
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
