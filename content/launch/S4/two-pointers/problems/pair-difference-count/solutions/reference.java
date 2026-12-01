import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        Arrays.sort(h);
        // runs of equal heights: vals[t] is a height, cnts[t] how many students have it
        long[] vals = new long[n], cnts = new long[n];
        int m = 0;
        for (long x : h) {
            if (m > 0 && vals[m - 1] == x) cnts[m - 1]++;
            else { vals[m] = x; cnts[m] = 1; m++; }
        }
        long ans = 0;
        if (k == 0) {
            // same height: any 2 of the c students of a run make a pair
            for (int t = 0; t < m; t++) ans += cnts[t] * (cnts[t] - 1) / 2;
        } else {
            int j = 0;
            for (int i = 0; i < m; i++) {
                long want = vals[i] + k;
                while (j < m && vals[j] < want) j++;
                long here = (j < m && vals[j] == want) ? cnts[j] : 0;
                ans += cnts[i] * here;   // viz: look
            }
        }
        System.out.println(ans);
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
