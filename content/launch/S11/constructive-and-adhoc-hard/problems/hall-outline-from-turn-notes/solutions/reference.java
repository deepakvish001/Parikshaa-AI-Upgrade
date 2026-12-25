import java.io.*;
import java.util.*;

public class Main {
    static int[] up, down;

    static void link(int u, int v) {
        up[u] = v;
        down[v] = u;
    }

    static void insert(int line, int near, boolean forward) {
        int u = forward ? near : down[near], v = up[u];
        link(u, line);
        link(line, v);
    }

    // Return the corners as {x, y}, or null if no hall has these turns.
    static int[][] hallOutline(String s) {
        int n = s.length(), difference = 0;
        for (int i = 0; i < n; i++) difference += s.charAt(i) == 'L' ? 1 : -1;
        if (Math.abs(difference) != 4) return null;
        boolean mirrored = difference < 0;
        boolean[] left = new boolean[n], gone = new boolean[n];
        int[] head = new int[n], before = new int[n], after = new int[n], todo = new int[3 * n];
        int size = 0;
        for (int i = 0, d = 0; i < n; i++) {
            left[i] = (s.charAt(i) == 'L') != mirrored;
            d = (d + (left[i] ? 1 : 3)) % 4;
            head[i] = d;
            before[i] = (i + n - 1) % n;
            after[i] = (i + 1) % n;
            todo[size++] = i;
        }
        int[][] undo = new int[n][];
        int alive = n, done = 0;
        while (alive > 4) {
            int c = todo[--size];
            int b = before[c], a = before[b];
            if (gone[c] || left[c] || !left[a] || !left[b]) continue;
            int p = before[a];
            after[p] = c;
            before[c] = p;
            gone[a] = true;
            gone[b] = true;
            left[c] = true;
            alive -= 2;
            undo[done++] = new int[] {a, b, c, p};
            todo[size++] = after[after[c]];
            todo[size++] = after[c];
        }
        // wall i starts at corner i and lies on its own line; n and n + 1 are the two list heads
        up = new int[n + 2];
        down = new int[n + 2];
        int start = 0;
        while (gone[start]) start++;
        int[] wall = new int[4];
        for (int i = 0, at = start; i < 4; i++, at = after[at]) wall[head[at]] = at;
        link(n, wall[3]);
        link(wall[3], wall[1]);
        link(wall[1], n);
        link(n + 1, wall[0]);
        link(wall[0], wall[2]);
        link(wall[2], n + 1);
        for (int i = done - 1; i >= 0; i--) {
            int a = undo[i][0], b = undo[i][1], c = undo[i][2], p = undo[i][3];
            insert(a, c, head[p] < 2);  // viz: bump
            insert(b, p, head[c] < 2);
        }
        int[] rank = new int[n];
        for (int listHead = n; listHead < n + 2; listHead++) {
            int number = 0;
            for (int at = up[listHead]; at != listHead; at = up[at]) rank[at] = ++number;
        }
        int[][] corners = new int[n][];
        for (int i = 0; i < n; i++) {
            int u = (i + n - 1) % n, v = i;
            if (head[u] % 2 == 0) {
                v = u;
                u = i;
            }
            int x = rank[u];
            if (mirrored) x = n / 2 + 1 - x;
            corners[i] = new int[] {x, rank[v]};  // viz: corner
        }
        return corners;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int[][] corners = hallOutline(in.next());
            if (corners == null) out.append("-1\n");
            else
                for (int[] c : corners) out.append(c[0]).append(' ').append(c[1]).append('\n');
        }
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
