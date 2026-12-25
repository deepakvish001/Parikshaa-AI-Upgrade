import java.io.*;
import java.util.*;

public class Main {
    static final int BASE = 32768;
    static long[] total = new long[2 * BASE], seen = new long[2 * BASE];
    static int[] cover = new int[2 * BASE];
    
    static void pull(int x) {
        if (cover[x] > 0) seen[x] = total[x];
        else if (x < BASE) seen[x] = seen[2 * x] + seen[2 * x + 1];
        else seen[x] = 0;
    }
    
    static void add(int low, int high, int step) {
        int a = low + BASE, b = high + BASE, left = a, right = b - 1;
        for (; a < b; a >>= 1, b >>= 1) {
            if ((a & 1) == 1) { cover[a] += step; pull(a); a++; }
            if ((b & 1) == 1) { --b; cover[b] += step; pull(b); }
        }
        for (left >>= 1; left > 0; left >>= 1) pull(left);
        for (right >>= 1; right > 0; right >>= 1) pull(right);
    }
    // boss[i] is the boss of tower i for i = 2..n. events[i] is {kind, v, x}.
    static long[] alertedFlights(int n, int[] boss, long[] flights, int[][] events) {
        int[] size = new int[n + 1], start = new int[n + 1], room = new int[n + 1], on = new int[n + 1];
        Arrays.fill(size, 1);
        for (int i = n; i > 1; i--) size[boss[i]] += size[i];
        room[1] = 1;
        for (int i = 2; i <= n; i++) {
            int p = boss[i];
            start[i] = room[p];
            room[p] += size[i];
            room[i] = start[i] + 1;
        }
        for (int i = 1; i <= n; i++) total[BASE + start[i]] = flights[i - 1];
        for (int x = BASE - 1; x > 0; x--) total[x] = total[2 * x] + total[2 * x + 1];
        long[] answers = new long[events.length];
        for (int k = 0; k < events.length; k++) {
            int v = events[k][1];
            if (events[k][0] == 1) {
                on[v] ^= 1;
                add(start[v], start[v] + size[v], on[v] == 1 ? 1 : -1);
            } else {
                int x = BASE + start[v];
                long delta = events[k][2] - total[x];
                for (int y = x; y > 0; y >>= 1) total[y] += delta;
                for (int y = x; y > 0; y >>= 1) pull(y);
            }
            answers[k] = seen[1];  // viz: event
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] boss = new int[n + 1];
        for (int i = 2; i <= n; i++) boss[i] = in.nextInt();
        long[] flights = new long[n];
        for (int i = 0; i < n; i++) flights[i] = in.nextLong();
        int[][] events = new int[q][3];
        for (int[] e : events) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            if (e[0] == 2) e[2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : alertedFlights(n, boss, flights, events)) out.append(x).append('\n');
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
