import java.io.*;
import java.util.*;

public class Main {
    static int[] depth;
    static int[][] up;

    static int meet(int a, int b) {
        if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
        for (int j = 0; j < 16; j++)
            if (((depth[a] - depth[b]) >> j & 1) != 0) a = up[j][a];
        if (a == b) return a;
        for (int j = 15; j >= 0; j--)
            if (up[j][a] != up[j][b]) { a = up[j][a]; b = up[j][b]; }
        return up[0][a];
    }

    static int dist(int a, int b) {
        return depth[a] + depth[b] - 2 * depth[meet(a, b)];
    }

    static int middle(int a, int b, int c) {
        int best = meet(a, b), second = meet(a, c), third = meet(b, c);
        if (depth[second] > depth[best]) best = second;
        if (depth[third] > depth[best]) best = third;
        return best;
    }

    static int solve(int a, int b, int c, int d, int s) {
        int x = middle(a, b, c), y = middle(a, b, d);
        if (x == y && dist(c, x) + dist(x, d) != dist(c, d)) return -1;
        int first = dist(a, x), last = dist(a, y);
        if (first > last) {
            int t = x; x = y; y = t;
            t = first; first = last; last = t;
        }
        int span = last - first, cx = dist(c, x), cy = dist(c, y);
        if (cx < cy) return first == s + cx ? first : -1;
        int twice = s + cy + span - first;
        if (twice % 2 != 0 || twice < 0 || twice > 2 * span) return -1;
        return first + twice / 2;
    }

    // trips[i] is {a, b, c, d, s}. Return one minute (or -1) per pair.
    static int[] meetMinutes(int n, int[] parent, int[][] trips) {
        depth = new int[n + 1];
        up = new int[16][n + 1];
        Arrays.fill(up[0], 1);
        for (int i = 2; i <= n; i++) {
            depth[i] = depth[parent[i]] + 1;
            up[0][i] = parent[i];
        }
        for (int j = 1; j < 16; j++)
            for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
        int[] answers = new int[trips.length];
        for (int i = 0; i < trips.length; i++) {
            int[] t = trips[i];
            answers[i] = solve(t[0], t[1], t[2], t[3], t[4]);  // viz: pair
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] trips = new int[q][5];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 5; j++) trips[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int answer : meetMinutes(n, parent, trips)) out.append(answer).append('\n');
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
