import java.io.*;
import java.util.*;

public class Main {
    static long mostCoins(int n, int[] coin, int[] finish, int[][] links) {
        int[] head = new int[n + 1], next = new int[links.length + 1], to = new int[links.length + 1];
        for (int i = 0; i < links.length; i++) {
            to[i + 1] = links[i][1];
            next[i + 1] = head[links[i][0]];
            head[links[i][0]] = i + 1;
        }
        boolean[] stop = new boolean[n + 1];
        for (int s : finish) stop[s] = true;
        int[] index = new int[n + 1], low = new int[n + 1], group = new int[n + 1];
        int[] stk = new int[n + 1], work = new int[n + 1], at = head.clone(), members = new int[n];
        long[] best = new long[n + 1];
        int top = 0, depth = 0, clock = 1, groups = 0;
        stk[top++] = 1;
        work[depth++] = 1;
        index[1] = low[1] = 1;
        while (depth > 0) {
            int x = work[depth - 1];
            if (at[x] != 0) {
                int y = to[at[x]];
                at[x] = next[at[x]];
                if (index[y] == 0) {
                    index[y] = low[y] = ++clock;
                    stk[top++] = y;
                    work[depth++] = y;
                } else if (group[y] == 0) {
                    low[x] = Math.min(low[x], index[y]);
                }
                continue;
            }
            depth--;
            if (depth > 0) low[work[depth - 1]] = Math.min(low[work[depth - 1]], low[x]);
            if (low[x] != index[x]) continue;
            int gid = ++groups, size = 0, y;
            do {
                y = stk[--top];
                group[y] = gid;
                members[size++] = y;
            } while (y != x);
            long after = -1, own = 0;
            boolean ends = false;
            for (int i = 0; i < size; i++) {
                int a = members[i];
                ends = ends || stop[a];
                own += coin[a - 1];
                for (int e = head[a]; e != 0; e = next[e])
                    if (group[to[e]] != gid) after = Math.max(after, best[group[to[e]]]);
            }
            if (ends) after = Math.max(after, 0);
            best[gid] = after < 0 ? -1 : after + own;  // viz: group
        }
        return best[group[1]];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), f = in.nextInt();
        int[] coin = new int[n], finish = new int[f];
        for (int i = 0; i < n; i++) coin[i] = in.nextInt();
        for (int i = 0; i < f; i++) finish[i] = in.nextInt();
        int[][] links = new int[m][2];
        for (int[] p : links) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        System.out.println(mostCoins(n, coin, finish, links));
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
