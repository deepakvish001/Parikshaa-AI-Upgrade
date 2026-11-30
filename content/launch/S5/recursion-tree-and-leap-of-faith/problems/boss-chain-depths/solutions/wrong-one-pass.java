import java.io.*;
import java.util.*;

public class Main {
    // Wrong: one loop from 1 to n, level[i] = level[boss[i]] + 1. It assumes every boss has a
    // smaller id, so the boss's level is already done. When the boss has a bigger id, level[boss]
    // is still 0 and the employee gets level 1.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] boss = new int[n + 1];
        int[] level = new int[n + 1];
        for (int i = 1; i <= n; i++) boss[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        int deepest = 0;
        for (int i = 1; i <= n; i++) {
            level[i] = (boss[i] == 0) ? 1 : level[boss[i]] + 1;
            out.append(level[i]).append(i == n ? '\n' : ' ');
            deepest = Math.max(deepest, level[i]);
        }
        out.append(deepest).append('\n');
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
