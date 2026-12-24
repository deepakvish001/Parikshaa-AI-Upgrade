import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }

    // Each road is {u, v, c}. Return {spread, total}, or null if impossible.
    static long[] evenPlan(int n, int[][] roads) {
        if (n == 1) return new long[] {0, 0};
        Arrays.sort(roads, (a, b) -> Integer.compare(a[2], b[2]));
        long[] best = null;
        int[] parent = new int[n + 1];
        for (int start = 0; start < roads.length; start++) {
            int low = roads[start][2];
            if (start > 0 && roads[start - 1][2] == low) continue;
            for (int i = 0; i <= n; i++) parent[i] = i;  // viz: start
            int left = n - 1;
            long total = 0;
            for (int k = start; k < roads.length; k++) {
                int c = roads[k][2];
                if (best != null && c - low > best[0]) break;
                int a = find(parent, roads[k][0]), b = find(parent, roads[k][1]);
                if (a == b) continue;
                parent[a] = b;
                total += c;
                if (--left == 0) {
                    long spread = c - low;
                    if (best == null || spread < best[0] || (spread == best[0] && total < best[1])) best = new long[] {spread, total};
                    break;
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        long[] answer = evenPlan(n, roads);
        System.out.println(answer == null ? "-1" : answer[0] + " " + answer[1]);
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
