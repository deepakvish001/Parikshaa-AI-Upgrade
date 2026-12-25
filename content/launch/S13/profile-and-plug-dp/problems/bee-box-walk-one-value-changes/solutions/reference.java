import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = -1000000000000000000L;

    static int[] use = new int[8];
    static int useCount;

    // The place of the other end of the piece; ends are 1 (opens), 2 (closes), 3 (the other end is final).
    static int partner(int state, int p) {
        int step = (state >> (2 * p) & 3) == 1 ? 1 : -1, depth = 0;
        while (true) {
            int d = state >> (2 * p) & 3;
            if (d == 1) depth++;
            if (d == 2) depth--;
            if (depth == 0) return p;
            p += step;
        }
    }

    // The state after skipping the box (-1: not allowed); fills use with the states after using it.
    static int moves(int state, int j, int c) {
        int done = 1 << (2 * c + 2);
        useCount = 0;
        if (state == done) return done;
        int down = 2 * j, right = 2 * j + 2, finals = 0;
        int left = state >> down & 3, up = state >> right & 3, rest = state & ~(15 << down);
        for (int p = 0; p <= c; p++) if ((state >> (2 * p) & 3) == 3) finals++;
        boolean wide = j < c - 1;
        if (left == 0 && up == 0) {
            if (wide) use[useCount++] = state | 1 << down | 2 << right;
            if (finals < 2) {
                use[useCount++] = state | 3 << down;
                if (wide) use[useCount++] = state | 3 << right;
            }
            if (state == 0) use[useCount++] = done;
            return state;
        }
        if (left == 0 || up == 0) {
            int end = left + up;
            use[useCount++] = rest | end << down;
            if (wide) use[useCount++] = rest | end << right;
            if (end == 3) {
                if (rest == 0) use[useCount++] = done;
            } else if (finals < 2) {
                use[useCount++] = rest | 3 << (2 * partner(state, left > 0 ? j : j + 1));
            }
        } else if (left == 3 && up == 3) {
            if (rest == 0) use[useCount++] = done;
        } else if (left == 3) {
            use[useCount++] = rest | 3 << (2 * partner(state, j + 1));
        } else if (up == 3) {
            use[useCount++] = rest | 3 << (2 * partner(state, j));
        } else if (left == 1 && up == 1) {
            use[useCount++] = rest ^ 3 << (2 * partner(state, j + 1));
        } else if (left == 2 && up == 2) {
            use[useCount++] = rest ^ 3 << (2 * partner(state, j));
        } else if (left == 2 && up == 1) {
            use[useCount++] = rest;
        }
        return -1;
    }

    // reports[t] = {a, b, x}. Return the answers in the same order.
    static long[] bestWalks(int r, int c, int[][] honey, int[][] reports) {
        int done = 1 << (2 * c + 2);
        // number the states that can be reached at each column, and write down all moves between them
        int[][] number = new int[c][done + 1];
        for (int[] row : number) Arrays.fill(row, -1);
        int[] states = new int[c];
        List<List<int[]>> skips = new ArrayList<>(), uses = new ArrayList<>();
        for (int j = 0; j < c; j++) {
            skips.add(new ArrayList<>());
            uses.add(new ArrayList<>());
        }
        ArrayDeque<int[]> todo = new ArrayDeque<>();
        number[0][0] = states[0]++;
        todo.push(new int[] {0, 0});
        while (!todo.isEmpty()) {
            int[] top = todo.pop();
            int j = top[0], state = top[1], after = (j + 1) % c;
            int skip = moves(state, j, c);
            for (int k = skip >= 0 ? -1 : 0; k < useCount; k++) {
                int s = k < 0 ? skip : use[k];
                if (after == 0 && s != done) s <<= 2;
                if (number[after][s] < 0) {
                    number[after][s] = states[after]++;
                    todo.push(new int[] {after, s});
                }
                (k < 0 ? skips : uses).get(j).add(new int[] {number[j][state], number[after][s]});
            }
        }

        int n = r * c;
        long[][] front = new long[n + 1][];
        front[0] = new long[states[0]];
        Arrays.fill(front[0], NONE);
        front[0][0] = 0;
        for (int t = 0; t < n; t++) {
            int j = t % c;
            long[] now = front[t], fresh = new long[states[(j + 1) % c]];
            Arrays.fill(fresh, NONE);
            for (int[] m : skips.get(j)) fresh[m[1]] = Math.max(fresh[m[1]], now[m[0]]);
            for (int[] m : uses.get(j)) fresh[m[1]] = Math.max(fresh[m[1]], now[m[0]] + honey[t / c][j]);
            front[t + 1] = fresh;  // viz: box
        }

        long[] back = new long[states[0]], through = new long[n], avoid = new long[n];
        Arrays.fill(back, NONE);
        Arrays.fill(through, NONE);
        Arrays.fill(avoid, NONE);
        back[number[0][done]] = 0;
        for (int t = n - 1; t >= 0; t--) {
            int j = t % c;
            long[] now = front[t], old = new long[states[j]];
            Arrays.fill(old, NONE);
            for (int[] m : skips.get(j)) {
                avoid[t] = Math.max(avoid[t], now[m[0]] + back[m[1]]);
                old[m[0]] = Math.max(old[m[0]], back[m[1]]);
            }
            for (int[] m : uses.get(j)) {
                through[t] = Math.max(through[t], now[m[0]] + back[m[1]]);
                old[m[0]] = Math.max(old[m[0]], back[m[1]] + honey[t / c][j]);
            }
            back = old;
        }
        long[] answers = new long[reports.length];
        for (int k = 0; k < reports.length; k++) {
            int t = reports[k][0] * c + reports[k][1];
            answers[k] = Math.max(avoid[t], through[t] + reports[k][2]);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), q = in.nextInt();
        int[][] honey = new int[r][c], reports = new int[q][3];
        for (int[] row : honey)
            for (int j = 0; j < c; j++) row[j] = in.nextInt();
        for (int[] report : reports)
            for (int k = 0; k < 3; k++) report[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : bestWalks(r, c, honey, reports)) out.append(x).append('\n');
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
