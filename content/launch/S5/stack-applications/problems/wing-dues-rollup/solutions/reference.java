import java.io.*;
import java.util.*;

public class Main {
    static int[] outV;
    static long[] outT;

    // Postorder with our own stack of frames. A frame is (person v, k): v has already
    // handled her first k juniors. tot[v] starts as v's own dues and collects the totals
    // of her juniors as they report. Totals reach 4 * 10^10: long.
    static void reportOrder(int n, int[][] kids, long[] dues, int[] par) {
        long[] tot = dues.clone();
        outV = new int[n];
        outT = new long[n];
        int cnt = 0;
        int[] sv = new int[n], sk = new int[n];
        int sz = 0;
        sv[sz] = 1;
        sk[sz] = 0;
        sz++;
        while (sz > 0) {
            int v = sv[sz - 1], k = sk[sz - 1];
            if (k < kids[v].length) {
                sk[sz - 1] = k + 1;
                int c = kids[v][k];
                sv[sz] = c;
                sk[sz] = 0;
                sz++;  // viz: down
            } else {
                sz--;
                outV[cnt] = v;
                outT[cnt] = tot[v];
                cnt++;  // viz: report
                if (v != 1) tot[par[v]] += tot[v];
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] par = new int[n + 1];
        int[] deg = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            par[i] = in.nextInt();
            deg[par[i]]++;
        }
        int[][] kids = new int[n + 1][];
        for (int v = 0; v <= n; v++) kids[v] = new int[deg[v]];
        int[] fill = new int[n + 1];
        for (int i = 2; i <= n; i++) kids[par[i]][fill[par[i]]++] = i;  // increasing
        long[] dues = new long[n + 1];
        for (int i = 1; i <= n; i++) dues[i] = in.nextLong();
        reportOrder(n, kids, dues, par);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(outV[i]).append(' ').append(outT[i]).append('\n');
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
