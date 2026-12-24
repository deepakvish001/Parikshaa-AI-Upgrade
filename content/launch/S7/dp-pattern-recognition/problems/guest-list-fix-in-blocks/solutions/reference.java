import java.io.*;
import java.util.*;

public class Main {
    static int editCost(String s, String t, int r, int o, int e) {
        int n = s.length(), m = t.length();
        final int INF = 1000000000;
        int[] best = new int[m + 1];
        int[] cut = new int[m + 1];
        Arrays.fill(cut, INF);
        for (int j = 1; j <= m; j++) best[j] = o + e * j;
        for (int i = 1; i <= n; i++) {
            int diag = best[0], grow = INF;
            best[0] = o + e * i;
            for (int j = 1; j <= m; j++) {
                int up = best[j];
                cut[j] = Math.min(cut[j] + e, up + o + e);
                grow = Math.min(grow + e, best[j - 1] + o + e);
                int keep = diag + (s.charAt(i - 1) == t.charAt(j - 1) ? 0 : r);
                best[j] = Math.min(keep, Math.min(cut[j], grow));
                diag = up;
            }
            int done = i;  // viz: row
        }
        return best[m];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String t = in.next();
        int r = in.nextInt();
        int o = in.nextInt();
        int e = in.nextInt();
        System.out.println(editCost(s, t, r, o, e));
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
