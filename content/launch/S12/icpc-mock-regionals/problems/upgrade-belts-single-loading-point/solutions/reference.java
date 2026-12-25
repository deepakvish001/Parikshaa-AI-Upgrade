import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] head, next, to, cost, bhead, bnext, bto, bcost;

    static int spread(int[] h, int[] nx, int[] t, int[] c, int start, boolean[] seen, int power) {
        int[] stack = new int[n + 1];
        int top = 0, reached = 1;
        stack[top++] = start;
        seen[start] = true;
        while (top > 0) {
            int x = stack[--top];
            for (int e = h[x]; e >= 0; e = nx[e]) {
                if (c[e] <= power && !seen[t[e]]) {
                    seen[t[e]] = true;
                    stack[top++] = t[e];
                    reached++;
                }
            }
        }
        return reached;
    }

    static int good(int power) {
        boolean[] seen = new boolean[n + 1];
        int root = 1;
        for (int s = 1; s <= n; s++) {
            if (!seen[s]) {
                root = s;
                spread(head, next, to, cost, s, seen, power);
            }
        }
        if (spread(head, next, to, cost, root, new boolean[n + 1], power) < n) return 0;
        return spread(bhead, bnext, bto, bcost, root, new boolean[n + 1], power);
    }

    static void add(int[] h, int[] nx, int[] t, int[] c, int e, int x, int y, int w) {
        t[e] = y;
        c[e] = w;
        nx[e] = h[x];
        h[x] = e;
    }

    // belts[j] = {u, v, w}. Return {P, count}, or {-1, 0} when there is no answer.
    static int[] cheapestPower(int stations, int[][] belts) {
        n = stations;
        int m = belts.length;
        head = new int[n + 1];
        bhead = new int[n + 1];
        Arrays.fill(head, -1);
        Arrays.fill(bhead, -1);
        next = new int[2 * m];
        to = new int[2 * m];
        cost = new int[2 * m];
        bnext = new int[2 * m];
        bto = new int[2 * m];
        bcost = new int[2 * m];
        int[] levels = new int[m + 1];
        for (int j = 0; j < m; j++) {
            int u = belts[j][0], v = belts[j][1], w = belts[j][2];
            add(head, next, to, cost, 2 * j, u, v, 0);
            add(head, next, to, cost, 2 * j + 1, v, u, w);
            add(bhead, bnext, bto, bcost, 2 * j, v, u, 0);
            add(bhead, bnext, bto, bcost, 2 * j + 1, u, v, w);
            levels[j + 1] = w;
        }
        Arrays.sort(levels);
        if (good(levels[m]) == 0) return new int[] {-1, 0};
        int low = -1, high = m;
        while (high - low > 1) {
            int mid = (low + high) / 2;
            if (good(levels[mid]) > 0) high = mid;  // viz: probe
            else low = mid;
        }
        return new int[] {levels[high], good(levels[high])};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int stations = in.nextInt(), m = in.nextInt();
        int[][] belts = new int[m][3];
        for (int[] b : belts) for (int k = 0; k < 3; k++) b[k] = in.nextInt();
        int[] answer = cheapestPower(stations, belts);
        if (answer[0] < 0) System.out.println(-1);
        else System.out.println(answer[0] + " " + answer[1]);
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
