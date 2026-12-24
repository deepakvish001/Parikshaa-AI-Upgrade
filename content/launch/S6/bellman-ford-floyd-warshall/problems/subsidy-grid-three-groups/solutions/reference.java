import java.io.*;
import java.util.*;

public class Main {
    static long[] gridReport(int n, int[][] lines) {
        long INF = Long.MAX_VALUE / 4;
        long[] low = new long[n + 1];
        Arrays.fill(low, INF);
        low[1] = 0;
        for (int round = 1; round < n; round++) {
            boolean changed = false;
            for (int[] l : lines) {
                if (low[l[0]] < INF && low[l[0]] + l[2] < low[l[1]]) {
                    low[l[1]] = low[l[0]] + l[2];
                    changed = true;
                }
            }
            if (!changed) break;
        }
        List<List<Integer>> out = new ArrayList<>();
        for (int i = 0; i <= n; i++) out.add(new ArrayList<>());
        boolean[] bad = new boolean[n + 1];
        int[] queue = new int[n + 1];
        int size = 0;
        for (int[] l : lines) {
            int u = l[0], v = l[1];
            out.get(u).add(v);
            if (low[u] < INF && low[u] + l[2] < low[v] && !bad[v]) {
                bad[v] = true;  // viz: seed
                queue[size++] = v;
            }
        }
        for (int head = 0; head < size; head++) {
            for (int y : out.get(queue[head])) {
                if (!bad[y]) {
                    bad[y] = true;  // viz: spread
                    queue[size++] = y;
                }
            }
        }
        long dark = 0, priced = 0, total = 0;
        for (int v = 1; v <= n; v++) {
            if (low[v] >= INF) dark++;
            else if (!bad[v]) {
                priced++;
                total += low[v];
            }
        }
        return new long[] {dark, n - dark - priced, priced, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] lines = new int[m][3];
        for (int[] l : lines) for (int j = 0; j < 3; j++) l[j] = in.nextInt();
        long[] r = gridReport(n, lines);
        System.out.println(r[0] + " " + r[1] + " " + r[2] + " " + r[3]);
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
