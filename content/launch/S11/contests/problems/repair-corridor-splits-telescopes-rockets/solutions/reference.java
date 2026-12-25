import java.io.*;
import java.util.*;

public class Main {
    // halls[i-1] is 'T', 'R' or '.'; corridor i joins a[i] and b[i]. Return {damage, count}.
    static long[] worstCorridor(int n, String halls, int[] a, int[] b) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int e = 0; e < 2 * m; e++) {
            int i = e / 2;
            int from = e % 2 == 0 ? a[i] : b[i];
            to[e] = e % 2 == 0 ? b[i] : a[i];
            next[e] = head[from];
            head[from] = e;
        }
        int[] tel = new int[n + 1], roc = new int[n + 1], tin = new int[n + 1], low = new int[n + 1];
        int[] came = new int[n + 1], path = new int[n + 1];
        long T = 0, R = 0, best = 0;
        for (int i = 1; i <= n; i++) {
            tel[i] = halls.charAt(i - 1) == 'T' ? 1 : 0;
            roc[i] = halls.charAt(i - 1) == 'R' ? 1 : 0;
            T += tel[i];
            R += roc[i];
        }
        int clockNow = 1, hurt = 0, top = 1;
        tin[1] = low[1] = 1;
        came[1] = -1;
        path[0] = 1;
        while (top > 0) {
            int x = path[top - 1];
            int e = head[x];
            if (e >= 0) {
                head[x] = next[e];
                int y = to[e];
                if (e / 2 == came[x]) continue;
                if (tin[y] > 0) {
                    low[x] = Math.min(low[x], tin[y]);
                } else {
                    tin[y] = low[y] = ++clockNow;
                    came[y] = e / 2;
                    path[top++] = y;
                }
            } else {
                top--;
                if (top == 0) break;
                int p = path[top - 1];
                low[p] = Math.min(low[p], low[x]);
                tel[p] += tel[x];
                roc[p] += roc[x];
                long damage = low[x] > tin[p] ? tel[x] * (R - roc[x]) + roc[x] * (T - tel[x]) : 0;  // viz: back
                if (damage > best) {
                    best = damage;
                    hurt = 1;
                } else if (damage == best && damage > 0) {
                    hurt++;
                }
            }
        }
        return new long[] {best, best > 0 ? hurt : m};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String halls = in.next();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        long[] r = worstCorridor(n, halls, a, b);
        System.out.println(r[0] + " " + r[1]);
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
