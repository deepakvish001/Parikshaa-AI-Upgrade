import java.io.*;
import java.util.*;

public class Main {
    // up[i] for i = 2..n, days[i] and coal[i] for i = 1..n. Return the n pairs {with, without}.
    static int[][] withAndWithout(int n, int limit, int[] up, int[] days, int[] coal) {
        int[] size = new int[n + 1], place = new int[n + 1], room = new int[n + 1], at = new int[n];
        Arrays.fill(size, 1);
        for (int v = n; v > 1; v--) size[up[v]] += size[v];
        for (int v = 1; v <= n; v++) {
            if (v > 1) {
                place[v] = room[up[v]];
                room[up[v]] += size[v];
            }
            room[v] = place[v] + 1;
            at[place[v]] = v;
        }
        final int never = -1000000000;
        // head[x][d]: the most coal on ways from place 0 to place x in at most d days. tail: from x to the end.
        int[][] head = new int[n + 1][limit + 1], tail = new int[n + 1][limit + 1];
        for (int x = 1; x <= n; x++) Arrays.fill(head[x], never);
        for (int x = 0; x < n; x++) {
            int v = at[x], c = days[v], a = coal[v];
            int[] from = head[x], next = head[x + 1], to = head[x + size[v]];
            for (int d = c; d <= limit; d++) next[d] = Math.max(next[d], from[d - c] + a);
            for (int d = 0; d <= limit; d++) to[d] = Math.max(to[d], from[d]);  // viz: jump
        }
        int[] yes = new int[n + 1], skip = new int[n + 1];
        for (int x = n - 1; x >= 0; x--) {
            int v = at[x], c = days[v], a = coal[v];
            int[] from = head[x], near = tail[x + 1], far = tail[x + size[v]];
            int most = never, best = -1;
            int[] rest = x > 0 ? near : far;
            for (int d = 0; d <= limit; d++) most = Math.max(most, from[d] + rest[limit - d]);
            for (int d = 0; d + c <= limit; d++) best = Math.max(best, from[d] + a + near[limit - c - d]);
            skip[v] = most;
            yes[v] = best;
            for (int d = 0; d <= limit; d++) {
                tail[x][d] = far[d];
                if (d >= c) tail[x][d] = Math.max(tail[x][d], near[d - c] + a);
            }
        }
        int[][] answer = new int[n][];
        for (int v = 1; v <= n; v++) {
            if (v > 1) skip[v] = Math.max(skip[v], skip[up[v]]);
            answer[v - 1] = new int[] {yes[v], skip[v]};
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), limit = in.nextInt();
        int[] days = new int[n + 1], coal = new int[n + 1], up = new int[n + 1];
        for (int i = 1; i <= n; i++) days[i] = in.nextInt();
        for (int i = 1; i <= n; i++) coal[i] = in.nextInt();
        for (int i = 2; i <= n; i++) up[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] pair : withAndWithout(n, limit, up, days, coal)) {
            out.append(pair[0]).append(' ').append(pair[1]).append('\n');
        }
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
