import java.io.*;
import java.util.*;

public class Main {
    // Pair i is u[i], v[i]. Return the smallest difference, or -1.
    static int bestBalance(int n, int[] u, int[] v) {
        int m = u.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = v[i];
            next[2 * i] = head[u[i]];
            head[u[i]] = 2 * i;
            to[2 * i + 1] = u[i];
            next[2 * i + 1] = head[v[i]];
            head[v[i]] = 2 * i + 1;
        }
        int[] side = new int[n + 1], times = new int[n + 1], group = new int[n];
        for (int start = 1; start <= n; start++) {
            if (side[start] != 0) continue;
            side[start] = 1;
            group[0] = start;
            int size = 1, lean = 0;
            for (int at = 0; at < size; at++) {
                int x = group[at];
                lean += side[x];  // viz: paint
                for (int e = head[x]; e >= 0; e = next[e]) {
                    int w = to[e];
                    if (side[w] == 0) {
                        side[w] = -side[x];
                        group[size++] = w;
                    } else if (side[w] == side[x]) {
                        return -1;
                    }
                }
            }
            times[Math.abs(lean)]++;
        }
        boolean[] reach = new boolean[n + 1];
        reach[0] = true;
        int total = 0;
        for (int value = 1; value <= n; value++) {
            int left = times[value];
            for (int pack = 1; left > 0; pack *= 2) {
                int take = Math.min(pack, left), item = take * value;
                total += item;
                for (int s = total; s >= item; s--)
                    if (reach[s - item]) reach[s] = true;
                left -= take;
            }
        }
        int x = total / 2;
        while (!reach[x]) x--;
        return total - 2 * x;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        System.out.println(bestBalance(n, u, v));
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
