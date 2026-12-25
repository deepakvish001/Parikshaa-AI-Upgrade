import java.io.*;
import java.util.*;

public class Main {
    // lanes[j] is {u, v, gold}. Returns {total, legs, count}, or null when there is no voyage.
    static long[] bestVoyages(int n, int[][] lanes) {
        int[] head = new int[n + 1], waiting = new int[n + 1], fewest = new int[n + 1], ready = new int[n + 1];
        int[] after = new int[lanes.length];
        java.util.Arrays.fill(head, -1);
        for (int j = 0; j < lanes.length; j++) {
            after[j] = head[lanes[j][0]];
            head[lanes[j][0]] = j;
            waiting[lanes[j][1]]++;
        }
        long[] best = new long[n + 1], ways = new long[n + 1];
        boolean[] seen = new boolean[n + 1];
        seen[1] = true;
        ways[1] = 1;
        int size = 0;
        for (int p = 1; p <= n; p++) if (waiting[p] == 0) ready[size++] = p;
        while (size > 0) {
            int at = ready[--size];
            for (int j = head[at]; j >= 0; j = after[j]) {
                int v = lanes[j][1];
                if (seen[at]) {
                    long coins = best[at] + lanes[j][2];
                    int used = fewest[at] + 1;
                    if (!seen[v] || coins > best[v] || (coins == best[v] && used < fewest[v])) {
                        seen[v] = true;
                        best[v] = coins;
                        fewest[v] = used;
                        ways[v] = ways[at];
                    } else if (coins == best[v] && used == fewest[v]) {
                        ways[v] = (ways[v] + ways[at]) % 1000000007L;
                    }
                }
                if (--waiting[v] == 0) ready[size++] = v;  // viz: lane
            }
        }
        return seen[n] ? new long[] {best[n], fewest[n], ways[n]} : null;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] lanes = new int[m][3];
        for (int j = 0; j < m; j++)
            for (int k = 0; k < 3; k++) lanes[j][k] = in.nextInt();
        long[] a = bestVoyages(n, lanes);
        System.out.println(a == null ? "NO" : a[0] + " " + a[1] + " " + a[2]);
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
