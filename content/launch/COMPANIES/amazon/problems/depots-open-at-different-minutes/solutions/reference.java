import java.io.*;
import java.util.*;

public class Main {
    static int[] owner, when;

    static int offer(int v, int who, int at, int[] into, int size) {
        if (owner[v] < 0) {
            owner[v] = who;
            when[v] = at;
            into[size++] = v;
        } else if (when[v] == at && who < owner[v]) {
            owner[v] = who;
        }
        return size;
    }

    static int[] serveCounts(String[] grid, int[] r, int[] c, int[] t) {
        int R = grid.length, C = grid[0].length(), k = t.length;
        owner = new int[R * C];
        when = new int[R * C];
        Arrays.fill(owner, -1);
        int[] total = new int[k], front = new int[R * C], nxt = new int[R * C];
        long[] order = new long[k];
        for (int i = 0; i < k; i++) order[i] = (long) t[i] * 100000 + i;
        Arrays.sort(order);
        int size = 0, now = 0, p = 0;
        int[] dx = {1, -1, 0, 0}, dy = {0, 0, 1, -1};
        while (size > 0 || p < k) {
            if (size == 0) {
                now = t[(int) (order[p] % 100000)];
                for (; p < k && order[p] / 100000 == now; p++) {
                    int i = (int) (order[p] % 100000);
                    size = offer((r[i] - 1) * C + c[i] - 1, i, now, front, size);
                }
                continue;
            }
            int m = 0;
            for (int j = 0; j < size; j++) {
                int cell = front[j], me = owner[cell];
                total[me]++; // viz: take
                for (int d = 0; d < 4; d++) {
                    int x = cell / C + dx[d], y = cell % C + dy[d];
                    if (x >= 0 && x < R && y >= 0 && y < C && grid[x].charAt(y) == '.') m = offer(x * C + y, me, now + 1, nxt, m);
                }
            }
            now++;
            for (; p < k && order[p] / 100000 == now; p++) {
                int i = (int) (order[p] % 100000);
                m = offer((r[i] - 1) * C + c[i] - 1, i, now, nxt, m);
            }
            int[] swap = front;
            front = nxt;
            nxt = swap;
            size = m;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt(), k = in.nextInt();
        String[] grid = new String[R];
        for (int i = 0; i < R; i++) grid[i] = in.next();
        int[] r = new int[k], c = new int[k], t = new int[k];
        for (int i = 0; i < k; i++) {
            r[i] = in.nextInt();
            c[i] = in.nextInt();
            t[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : serveCounts(grid, r, c, t)) out.append(x).append(' ');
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
