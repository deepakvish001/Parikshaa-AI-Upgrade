import java.io.*;
import java.util.*;

public class Main {
    static long leastLoss(int S, int[] c, int[] u, int[] s, int[] v) {
        if (S > 0) {
            Integer[] order = new Integer[s.length];
            for (int i = 0; i < s.length; i++) order[i] = i;
            Arrays.sort(order, (a, b) -> Long.compare((long) v[a] * s[b], (long) v[b] * s[a]));
            long free = 0, lost = 0;
            for (int i : order) {
                if (free >= S) break;
                free += s[i];
                lost += v[i];
            }
            return free >= S ? lost : -1;
        }
        long none = Long.MAX_VALUE / 2;
        long[] best = new long[S + 1];
        Arrays.fill(best, none);
        best[0] = 0;
        long answer = -1;
        for (int i = 0; i < c.length; i++) {
            for (int freed = S; freed >= 0; freed--) {
                long now = best[freed];
                if (now == none) continue;
                int to = Math.min(S, freed + c[i]);
                best[to] = Math.min(best[to], now + u[i]);
                to = Math.min(S, freed + s[i]);
                best[to] = Math.min(best[to], now + v[i]);
            }
            answer = best[S] < none ? best[S] : -1;  // viz: app
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), S = in.nextInt();
        int[] c = new int[n], u = new int[n], s = new int[n], v = new int[n];
        for (int i = 0; i < n; i++) {
            c[i] = in.nextInt();
            u[i] = in.nextInt();
            s[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(leastLoss(S, c, u, s, v));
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
