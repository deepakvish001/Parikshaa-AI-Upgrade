import java.io.*;
import java.util.*;

public class Main {
    // power is indexed 1..n, tunnel i joins from[i] and to[i]. Return the smallest total power.
    static long leastPower(int n, int[] power, int[] from, int[] to, int[] gaps) {
        final long INF = Long.MAX_VALUE / 4;
        int[] room = new int[n + 1], first = new int[n + 1], next = new int[2 * n];
        Arrays.fill(room, 1);
        Arrays.fill(first, -1);
        for (int i = 0; i < n - 1; i++) {
            next[2 * i] = first[from[i]];
            first[from[i]] = 2 * i;
            next[2 * i + 1] = first[to[i]];
            first[to[i]] = 2 * i + 1;
            room[from[i]] += 2 * gaps[i] - 1;
            room[to[i]] += 2 * gaps[i] - 1;
        }
        int[] parent = new int[n + 1], wall = new int[n + 1], order = new int[n];
        order[0] = 1;
        int used = 1;
        for (int i = 0; i < n; i++) {
            int v = order[i];
            for (int e = first[v]; e >= 0; e = next[e]) {
                int u = e % 2 == 0 ? to[e / 2] : from[e / 2];
                if (u == parent[v]) continue;
                parent[u] = v;
                wall[u] = gaps[e / 2];
                order[used++] = u;
            }
        }
        long[] base = new long[n + 1];
        long[][] table = new long[n + 1][];
        for (int v = 1; v <= n; v++) table[v] = new long[room[v] + 1];
        for (int i = n - 1; i >= 0; i--) {
            int v = order[i], high = room[v], p = parent[v], gap = wall[v];
            long[] left = new long[high + 1], right = new long[high + 2];
            left[0] = INF;
            right[high + 1] = INF;
            for (int c = 1; c <= high; c++) {
                table[v][c] += (long) power[v] * c;
                left[c] = Math.min(left[c - 1], table[v][c]);
            }
            for (int c = high; c >= 1; c--) right[c] = Math.min(right[c + 1], table[v][c]);
            long lowest = left[high];
            base[p] += base[v] + lowest;  // viz: hand
            if (p == 0) break;
            for (int c = 1; c <= Math.min(room[p], high + gap - 1); c++) {
                long a = c > gap ? left[c - gap] : INF;
                long b = c + gap <= high ? right[c + gap] : INF;
                table[p][c] += Math.min(a, b) - lowest;
            }
            table[v] = null;
        }
        return base[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] power = new int[n + 1], from = new int[n], to = new int[n], gaps = new int[n];
        for (int i = 1; i <= n; i++) power[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
            gaps[i] = in.nextInt();
        }
        System.out.println(leastPower(n, power, from, to, gaps));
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
