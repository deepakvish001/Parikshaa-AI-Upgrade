import java.io.*;
import java.util.*;

public class Main {
    static int clock, size;
    static int[] owner, when, fresh;

    static void reach(int u, int who) {
        if (when[u] < 0) {
            when[u] = clock;
            owner[u] = who;  // viz: claim
            fresh[size++] = u;
        } else if (when[u] == clock && who < owner[u]) {
            owner[u] = who;
        }
    }

    // camps[i] = {row, column, start}, rows and columns from 1. Return the count of each camp.
    static int[] claimedSquares(String[] rows, int[][] camps) {
        int n = rows.length, m = rows[0].length(), k = camps.length;
        char[] cells = String.join("", rows).toCharArray();
        Integer[] order = new Integer[k];
        for (int i = 0; i < k; i++) order[i] = i;
        java.util.Arrays.sort(order, (x, y) -> Integer.compare(camps[x][2], camps[y][2]));
        owner = new int[n * m];
        when = new int[n * m];
        for (int v = 0; v < n * m; v++) when[v] = -1;
        int[] frontier = new int[n * m];
        fresh = new int[n * m];
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        int length = 0, nxt = 0;
        clock = 0;
        while (length > 0 || nxt < k) {
            if (length == 0) clock = Math.max(clock, camps[order[nxt]][2]);
            else clock++;
            size = 0;
            for (int j = 0; j < length; j++) {
                int v = frontier[j];
                for (int d = 0; d < 4; d++) {
                    int a = v / m + dr[d], b = v % m + dc[d];
                    if (a >= 0 && a < n && b >= 0 && b < m && cells[a * m + b] == '.') reach(a * m + b, owner[v]);
                }
            }
            while (nxt < k && camps[order[nxt]][2] == clock) {
                int i = order[nxt++];
                reach((camps[i][0] - 1) * m + camps[i][1] - 1, i + 1);  // viz: camp
            }
            int[] swap = frontier;
            frontier = fresh;
            fresh = swap;
            length = size;
        }
        int[] result = new int[k];
        for (int who : owner) if (who > 0) result[who - 1]++;
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        in.nextInt();
        int k = in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        int[][] camps = new int[k][3];
        for (int i = 0; i < k; i++)
            for (int j = 0; j < 3; j++) camps[i][j] = in.nextInt();
        int[] result = claimedSquares(rows, camps);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < k; i++) out.append(i > 0 ? " " : "").append(result[i]);
        System.out.println(out);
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
