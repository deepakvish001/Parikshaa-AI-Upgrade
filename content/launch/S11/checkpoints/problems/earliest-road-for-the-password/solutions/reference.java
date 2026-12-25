import java.io.*;
import java.util.*;

public class Main {
    static int[][] vec, stamp;

    static void add(int g, int z, int t) {
        for (int bit = 29; bit >= 0; bit--) {
            if ((z >> bit & 1) == 0) continue;
            if (vec[g][bit] == 0) {
                vec[g][bit] = z;
                stamp[g][bit] = t;
                return;
            }
            z ^= vec[g][bit];
        }
    }

    // roads[j] = {u, v, w} in opening order; clues[i] = {a, b, c}. Return one t for each clue.
    static int[] earliestRoad(int n, int[][] roads, int[][] clues) {
        int never = roads.length + 1;
        int[] parent = new int[n + 1], joined = new int[n + 1], step = new int[n + 1], size = new int[n + 1];
        vec = new int[n + 1][30];
        stamp = new int[n + 1][30];
        for (int v = 0; v <= n; v++) {
            parent[v] = v;
            joined[v] = never;
            size[v] = 1;
        }
        int t = 0;
        for (int[] road : roads) {
            t++;
            int x = road[0], y = road[1], z = road[2];
            while (parent[x] != x) {
                z ^= step[x];
                x = parent[x];
            }
            while (parent[y] != y) {
                z ^= step[y];
                y = parent[y];
            }
            if (x == y) {
                add(x, z, t);
                continue;
            }
            if (size[x] > size[y]) {
                int swap = x;
                x = y;
                y = swap;
            }
            parent[x] = y;
            joined[x] = t;
            step[x] = z;
            size[y] += size[x];
            for (int value : vec[x])
                if (value != 0) add(y, value, t);
        }
        int[] out = new int[clues.length];
        for (int i = 0; i < clues.length; i++) {
            int x = clues[i][0], y = clues[i][1], z = clues[i][2], since = 0;
            while (x != y) {
                if (joined[x] > joined[y]) {
                    int swap = x;
                    x = y;
                    y = swap;
                }
                if (joined[x] == never) break;
                since = joined[x];
                z ^= step[x];
                x = parent[x];
            }
            int answer = -1;
            if (x == y) {
                while (true) {
                    int rest = z, when = since;
                    for (int bit = 29; bit >= 0; bit--) {
                        if ((rest >> bit & 1) == 0) continue;
                        if (vec[x][bit] == 0) break;
                        rest ^= vec[x][bit];
                        when = Math.max(when, stamp[x][bit]);
                    }
                    if (rest == 0 && when < joined[x]) {
                        answer = when;
                        break;
                    }
                    if (joined[x] == never) break;
                    since = joined[x];
                    x = parent[x];
                }
            }
            out[i] = answer;  // viz: tell
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] roads = new int[m][3], clues = new int[q][3];
        for (int[] r : roads)
            for (int k = 0; k < 3; k++) r[k] = in.nextInt();
        for (int[] r : clues)
            for (int k = 0; k < 3; k++) r[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int value : earliestRoad(n, roads, clues)) out.append(value).append('\n');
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
