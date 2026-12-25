import java.io.*;
import java.util.*;

public class Main {
    // Return one answer for every family.
    static int[] lastMoment(int n, int[] chair, int[] families) {
        int k = chair.length;
        int[] len = new int[n + 2];
        int[] best = new int[k + 1];
        boolean[] taken = new boolean[n + 2];
        for (int c : chair) taken[c] = true;
        int run = 0;
        for (int c = 1; c <= n + 1; c++) {
            if (c <= n && !taken[c]) {
                run++;
            } else if (run > 0) {
                len[c - 1] = run;
                len[c - run] = run;
                best[k] = Math.max(best[k], run);
                run = 0;
            }
        }
        for (int t = k; t >= 1; t--) {
            int c = chair[t - 1];
            taken[c] = false;
            int left = c > 1 && !taken[c - 1] ? len[c - 1] : 0;
            int right = c < n && !taken[c + 1] ? len[c + 1] : 0;
            int joined = left + right + 1;
            len[c - left] = joined;
            len[c + right] = joined;
            best[t - 1] = Math.max(best[t], joined);  // viz: free
        }
        int[] out = new int[families.length];
        for (int i = 0; i < families.length; i++) {
            int lo = 0, hi = k + 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (best[mid] >= families[i]) lo = mid + 1;
                else hi = mid;
            }
            out[i] = lo - 1;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[] chair = new int[k];
        int[] families = new int[q];
        for (int i = 0; i < k; i++) chair[i] = in.nextInt();
        for (int i = 0; i < q; i++) families[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int a : lastMoment(n, chair, families)) sb.append(a).append(' ');
        System.out.println(sb.toString().trim());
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
