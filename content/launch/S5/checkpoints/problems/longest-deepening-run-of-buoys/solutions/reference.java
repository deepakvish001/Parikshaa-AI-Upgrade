import java.io.*;
import java.util.*;

public class Main {
    // depth[i] and nxt[i] describe buoy i (index 0 is unused). Return the length.
    static int deepestRun(int head, int[] depth, int[] nxt) {
        int best = 0, run = 0, before = 0;
        for (int at = head; at != 0; at = nxt[at]) {
            run = (run > 0 && depth[at] > before) ? run + 1 : 1;  // viz: walk
            if (run > best) best = run;
            before = depth[at];
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), head = in.nextInt();
        int[] depth = new int[n + 1], nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) depth[i] = in.nextInt();
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        System.out.println(deepestRun(head, depth, nxt));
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
