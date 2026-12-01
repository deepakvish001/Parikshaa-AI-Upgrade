import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] b = new long[n];
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);   // change -> how many neighbour pairs
        for (int i = 0; i + 1 < n; i++) {
            long d = b[i + 1] - b[i];
            cnt.merge(d, 1, Integer::sum);   // viz: diff
        }
        long best = 0;
        int bestCnt = 0;
        for (Map.Entry<Long, Integer> e : cnt.entrySet()) {
            long d = e.getKey();
            int c = e.getValue();
            if (c > bestCnt || (c == bestCnt && d < best)) {
                best = d; bestCnt = c;   // viz: best
            }
        }
        System.out.println(best + " " + bestCnt);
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
