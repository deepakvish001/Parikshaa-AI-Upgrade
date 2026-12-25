import java.io.*;
import java.util.*;

public class Main {
    // events[i] = {kind, a, b}. Return the first event number for each team, or -1.
    static int[] readyTimes(int n, int[][] events, long[] need, int[][] teams) {
        int m = events.length, k = teams.length;
        int[] low = new int[k], high = new int[k], head = new int[m + 1], next = new int[k];
        Arrays.fill(low, 1);
        Arrays.fill(high, m + 1);
        int[] parent = new int[n + 1], count = new int[n + 1];
        long[] add = new long[n + 1];
        while (true) {
            Arrays.fill(head, -1);
            boolean openLeft = false;
            for (int j = 0; j < k; j++)
                if (low[j] < high[j]) {
                    int mid = (low[j] + high[j]) / 2;
                    next[j] = head[mid];
                    head[mid] = j;
                    openLeft = true;
                }
            if (!openLeft) break;
            for (int i = 0; i <= n; i++) {
                parent[i] = i;
                count[i] = 1;
                add[i] = 0;
            }
            for (int t = 1; t <= m; t++) {
                int kind = events[t - 1][0], a = events[t - 1][1], b = events[t - 1][2];
                while (parent[a] != a) a = parent[a];
                if (kind == 2) {
                    add[a] += b;
                } else {
                    while (parent[b] != b) b = parent[b];
                    if (a != b) {
                        if (count[a] < count[b]) {
                            int swap = a;
                            a = b;
                            b = swap;
                        }
                        parent[b] = a;
                        add[b] -= add[a];
                        count[a] += count[b];
                    }
                }
                for (int j = head[t]; j >= 0; j = next[j]) {
                    long total = 0;
                    for (int s : teams[j]) {
                        while (parent[s] != s) {
                            total += add[s];
                            s = parent[s];
                        }
                        total += add[s];
                    }
                    if (total >= need[j]) high[j] = t;  // viz: check
                    else low[j] = t + 1;
                }
            }
        }
        for (int j = 0; j < k; j++)
            if (low[j] > m) low[j] = -1;
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] events = new int[m][3];
        for (int[] e : events)
            for (int i = 0; i < 3; i++) e[i] = in.nextInt();
        long[] need = new long[k];
        int[][] teams = new int[k][];
        for (int j = 0; j < k; j++) {
            need[j] = in.nextLong();
            teams[j] = new int[in.nextInt()];
            for (int i = 0; i < teams[j].length; i++) teams[j][i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int t : readyTimes(n, events, need, teams)) out.append(t).append(' ');
        System.out.println(out.toString().trim());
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
