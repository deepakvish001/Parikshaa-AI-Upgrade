import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] bs = new int[n], be = new int[n];
        int T = 0;  // the last minute any booking ends
        for (int j = 0; j < n; j++) {
            bs[j] = in.nextInt();
            be[j] = in.nextInt();
            T = Math.max(T, be[j]);
        }
        // d[t] = rooms taken at minute t minus rooms taken at minute t - 1. Index e <= T, so T + 1 boxes.
        int[] d = new int[T + 1];
        for (int j = 0; j < n; j++) {
            int s = bs[j], e = be[j];
            d[s] += 1;  // the room is in use from minute s ...
            d[e] -= 1;  // viz: book
        }
        // Walk the minutes 0..T - 1: after adding d[t], cur is the rooms in use during minute t.
        int cur = 0, best = 0, at = 0;
        for (int t = 0; t < T; t++) {
            cur += d[t];
            if (cur > best) {  // strictly larger: on a tie the earlier minute stays
                best = cur;
                at = t;  // viz: better
            }
        }
        System.out.println(best + " " + at);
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
