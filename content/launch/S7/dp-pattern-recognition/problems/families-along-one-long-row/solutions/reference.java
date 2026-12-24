import java.io.*;
import java.util.*;

public class Main {
    static int seatGuests(int n, int[] family, int[] want) {
        final int INF = 1000000000;
        int[] prev = new int[n + 1];
        int[] cur = new int[n + 1];
        Arrays.fill(prev, INF);
        for (int j = 0; j < family.length; j++) {
            Arrays.fill(cur, INF);
            boolean same = j > 0 && family[j] == family[j - 1];
            int low = j == 0 ? 0 : INF;
            for (int c = 1; c <= n; c++) {
                if (j > 0 && c >= 2) low = Math.min(low, prev[c - 2]);
                int base = same ? prev[c - 1] : low;
                if (base < INF) cur[c] = base + Math.abs(c - want[j]);  // viz: sit
            }
            int[] swap = prev;
            prev = cur;
            cur = swap;
        }
        int best = INF;
        for (int v : prev) best = Math.min(best, v);
        return best < INF ? best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] family = new int[m];
        int[] want = new int[m];
        for (int i = 0; i < m; i++) family[i] = in.nextInt();
        for (int i = 0; i < m; i++) want[i] = in.nextInt();
        System.out.println(seatGuests(n, family, want));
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
