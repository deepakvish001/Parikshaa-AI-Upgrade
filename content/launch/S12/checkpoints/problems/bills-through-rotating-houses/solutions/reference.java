import java.io.*;
import java.util.*;

public class Main {
    // house[i] is the house of bill i + 1; rules holds {u, v}. Return {days, first} or {-1, 0}.
    static int[] planSittings(int k, int[] house, int[][] rules) {
        int n = house.length;
        int[] head = new int[n], next = new int[rules.length], waiting = new int[n], order = new int[n];
        Arrays.fill(head, -1);
        for (int e = 0; e < rules.length; e++) {
            int u = rules[e][0] - 1;
            next[e] = head[u];
            head[u] = e;
            waiting[rules[e][1] - 1]++;
        }
        int filled = 0;
        for (int b = 0; b < n; b++)
            if (waiting[b] == 0) order[filled++] = b;
        for (int i = 0; i < filled; i++)
            for (int e = head[order[i]]; e >= 0; e = next[e])
                if (--waiting[rules[e][1] - 1] == 0) order[filled++] = rules[e][1] - 1;
        if (filled < n) return new int[] {-1, 0};
        int[] best = {Integer.MAX_VALUE, 0};
        for (int first = 1; first <= k; first++) {
            int[] day = new int[n];
            int last = 0;
            for (int u : order) {
                int ready = day[u];
                day[u] = ready + ((house[u] - first - ready) % k + k) % k;  // viz: bill
                last = Math.max(last, day[u]);
                for (int e = head[u]; e >= 0; e = next[e]) {
                    int v = rules[e][1] - 1;
                    day[v] = Math.max(day[v], day[u]);
                }
            }
            if (last + 1 < best[0]) best = new int[] {last + 1, first};
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] house = new int[n];
        for (int i = 0; i < n; i++) house[i] = in.nextInt();
        int[][] rules = new int[m][];
        for (int i = 0; i < m; i++) rules[i] = new int[] {in.nextInt(), in.nextInt()};
        int[] answer = planSittings(k, house, rules);
        if (answer[0] < 0) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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
