import java.io.*;
import java.util.*;

public class Main {
    static long[] actorDays(int n, int[][] rules, int[][] actors) {
        int size = 1 << n;
        int[] need = new int[n];
        for (int[] rule : rules) need[rule[1] - 1] |= 1 << (rule[0] - 1);
        long[] reach = new long[size], finish = new long[size], through = new long[size];
        reach[0] = 1;
        for (int mask = 0; mask < size; mask++) {
            if (reach[mask] == 0) continue;
            for (int v = 0; v < n; v++)
                if ((mask >> v & 1) == 0 && (mask & need[v]) == need[v]) reach[mask | 1 << v] += reach[mask];  // viz: reach
        }
        finish[size - 1] = 1;
        for (int mask = size - 1; mask >= 0; mask--) {
            if (reach[mask] == 0) continue;
            for (int v = 0; v < n; v++)
                if ((mask >> v & 1) == 0 && (mask & need[v]) == need[v]) finish[mask] += finish[mask | 1 << v];
            through[mask] = reach[mask] * finish[mask];
        }
        long[] inside = through.clone(), around = through.clone();
        for (int v = 0; v < n; v++)
            for (int mask = 0; mask < size; mask++)
                if ((mask >> v & 1) != 0) {
                    inside[mask] += inside[mask ^ 1 << v];
                    around[mask ^ 1 << v] += around[mask];
                }
        long base = reach[size - 1] * (n + 2);
        long[] result = new long[actors.length];
        for (int i = 0; i < actors.length; i++) {
            int have = 0;
            for (int s : actors[i]) have |= 1 << (s - 1);
            result[i] = base - inside[size - 1 - have] - around[have];
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), r = in.nextInt(), q = in.nextInt();
        int[][] rules = new int[r][2];
        for (int i = 0; i < r; i++) {
            rules[i][0] = in.nextInt();
            rules[i][1] = in.nextInt();
        }
        int[][] actors = new int[q][];
        for (int i = 0; i < q; i++) {
            actors[i] = new int[in.nextInt()];
            for (int j = 0; j < actors[i].length; j++) actors[i][j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : actorDays(n, rules, actors)) out.append(x).append('\n');
        System.out.print(out);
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
