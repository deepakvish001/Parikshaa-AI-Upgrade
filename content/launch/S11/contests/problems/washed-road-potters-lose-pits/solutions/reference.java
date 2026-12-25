import java.io.*;
import java.util.*;

public class Main {
    static long[] worstRoad(int n, long[] potters, long[] pits, int[][] roads) {
        int m = roads.length;
        int[] head = new int[n + 1], nxt = new int[2 * m + 2], to = new int[2 * m + 2];
        for (int i = 0; i < m; i++) {
            int u = roads[i][0], v = roads[i][1], e = 2 * i + 2;
            to[e] = v; nxt[e] = head[u]; head[u] = e;
            to[e + 1] = u; nxt[e + 1] = head[v]; head[v] = e + 1;
        }
        long allPotters = 0, allPits = 0;
        for (int i = 1; i <= n; i++) {
            allPotters += potters[i];
            allPits += pits[i];
        }
        int[] order = new int[n + 1], low = new int[n + 1], came = new int[n + 1], at = head.clone(), stack = new int[n + 1];
        int size = 1, timer = 1, road = 0;
        stack[0] = 1;
        order[1] = low[1] = 1;
        long best = 0;
        while (size > 0) {
            int x = stack[size - 1];
            int e = at[x];
            if (e != 0) {
                at[x] = nxt[e];
                int y = to[e], i = e / 2;
                if (i == came[x]) continue;
                if (order[y] != 0) low[x] = Math.min(low[x], order[y]);
                else {
                    order[y] = low[y] = ++timer;
                    came[y] = i;
                    stack[size++] = y;
                }
                continue;
            }
            size--;
            if (size == 0) break;
            int up = stack[size - 1];
            low[up] = Math.min(low[up], low[x]);
            potters[up] += potters[x];
            pits[up] += pits[x];
            if (low[x] > order[up]) {  // viz: check
                long p = potters[x], q = pits[x];
                long lost = p * (allPits - q) + (allPotters - p) * q;
                if (lost > best || (lost == best && lost > 0 && came[x] < road)) {
                    best = lost;
                    road = came[x];
                }
            }
        }
        return new long[] {best, road};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] potters = new long[n + 1], pits = new long[n + 1];
        for (int i = 1; i <= n; i++) potters[i] = in.nextInt();
        for (int i = 1; i <= n; i++) pits[i] = in.nextInt();
        int[][] roads = new int[m][2];
        for (int i = 0; i < m; i++) {
            roads[i][0] = in.nextInt();
            roads[i][1] = in.nextInt();
        }
        long[] answer = worstRoad(n, potters, pits, roads);
        System.out.println(answer[0] + " " + answer[1]);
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
