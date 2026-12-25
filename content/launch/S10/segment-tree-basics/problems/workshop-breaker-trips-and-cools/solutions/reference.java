import java.io.*;
import java.util.*;

public class Main {
    static int[][] endAt, trips;
    static int c;

    static void leaf(int v, int load) {
        for (int s = 0; s < c; s++) {
            boolean full = s + load >= c;
            endAt[v][s] = full ? 0 : s + load;
            trips[v][s] = full ? 1 : 0;
        }
    }

    static void pull(int v) {
        int a = 2 * v, b = a + 1;
        for (int s = 0; s < c; s++) {
            int m = endAt[a][s];
            endAt[v][s] = endAt[b][m];
            trips[v][s] = trips[a][s] + trips[b][m];
        }
    }

    // events[t] = {1, i, x, 0} or {2, l, r, h}. Return {trips, heat} for every type 2.
    static List<int[]> breakerRuns(int limit, int[] w, int[][] events) {
        c = limit;
        int n = w.length, size = 1;
        while (size < n) size *= 2;
        endAt = new int[2 * size][c];
        trips = new int[2 * size][c];
        for (int[] row : endAt)
            for (int s = 0; s < c; s++) row[s] = s;
        for (int i = 0; i < n; i++) leaf(size + i, w[i]);
        for (int v = size - 1; v > 0; v--) pull(v);
        List<int[]> answers = new ArrayList<>();
        int[] left = new int[64], right = new int[64];
        for (int[] e : events) {
            if (e[0] == 1) {
                int v = size + e[1] - 1;
                leaf(v, e[2]);
                for (v /= 2; v > 0; v /= 2) pull(v);  // viz: pull
                continue;
            }
            int a = 0, b = 0;
            for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) left[a++] = lo++;
                if ((hi & 1) == 1) right[b++] = --hi;
            }
            while (b > 0) left[a++] = right[--b];
            int heat = e[3], total = 0;
            for (int k = 0; k < a; k++) {
                int v = left[k];
                total += trips[v][heat];
                heat = endAt[v][heat];  // viz: pass
            }
            answers.add(new int[] {total, heat});
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), limit = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] events = new int[q][4];
        for (int[] e : events) {
            for (int k = 0; k < 3; k++) e[k] = in.nextInt();
            if (e[0] == 2) e[3] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int[] a : breakerRuns(limit, w, events)) sb.append(a[0]).append(' ').append(a[1]).append('\n');
        System.out.print(sb);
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
