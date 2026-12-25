import java.io.*;
import java.util.*;

public class Main {
    static int[][] at;  // at[player][day] = game
    static int[] left, right, day, path;

    // the games of days p and q that hang together, from player x who is free on day q
    static int walk(int x, int p, int q) {
        int len = 0, now = p;
        while (at[x][now] >= 0) {
            int game = at[x][now];
            path[len++] = game;
            x = left[game] + right[game] - x;
            now = p + q - now;
        }
        return len;
    }

    static void turn(int len, int p, int q) {
        for (int i = 0; i < len; i++) {
            int g = path[i];
            at[left[g]][day[g]] = -1;
            at[right[g]][day[g]] = -1;
        }
        for (int i = 0; i < len; i++) {
            int g = path[i];
            day[g] = p + q - day[g];
            at[left[g]][day[g]] = g;
            at[right[g]][day[g]] = g;
        }
    }

    static int freeDay(int x) {
        int d = 0;
        while (at[x][d] >= 0) d++;
        return d;
    }

    // x[i], y[i] are the players of game i, from 1. Return the number of days, then the day of each game.
    static int[] planDays(int a, int b, int k, int[] x, int[] y) {
        int m = x.length, days = (m + k - 1) / k;
        left = new int[m];
        right = new int[m];
        day = new int[m];
        path = new int[m];
        int[] load = new int[a + b];
        for (int i = 0; i < m; i++) {
            left[i] = x[i] - 1;
            right[i] = a + y[i] - 1;
            days = Math.max(days, Math.max(++load[left[i]], ++load[right[i]]));
        }
        at = new int[a + b][days];
        for (int[] row : at) Arrays.fill(row, -1);
        for (int i = 0; i < m; i++) {
            int u = left[i], v = right[i];
            int p = freeDay(u), q = freeDay(v);
            if (at[v][p] >= 0) turn(walk(v, p, q), p, q);
            day[i] = p;  // viz: game
            at[u][p] = i;
            at[v][p] = i;
        }
        int[] held = new int[days];
        for (int d : day) held[d]++;
        int q = 0;
        for (int p = 0; p < days; p++) {
            while (held[p] > k) {
                while (held[q] >= k) q++;
                for (int s = 0; s < a && held[p] > k && held[q] < k; s++) {
                    if (at[s][p] < 0 || at[s][q] >= 0) continue;
                    int len = walk(s, p, q);
                    if (len % 2 == 1) {
                        turn(len, p, q);
                        held[p]--;
                        held[q]++;
                    }
                }
            }
        }
        int[] answer = new int[m + 1];
        answer[0] = days;
        for (int i = 0; i < m; i++) answer[i + 1] = day[i] + 1;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] x = new int[m], y = new int[m];
        for (int i = 0; i < m; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        int[] answer = planDays(a, b, k, x, y);
        StringBuilder out = new StringBuilder();
        out.append(answer[0]).append('\n');
        for (int i = 1; i <= m; i++) out.append(answer[i]).append(' ');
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
