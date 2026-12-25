import java.io.*;
import java.util.*;

public class Main {
    static int[] top;
    static int size, n;

    static void put(int i, int value) {
        int v = size + i;
        top[v] = value;
        for (v /= 2; v > 0; v /= 2) top[v] = Math.max(top[2 * v], top[2 * v + 1]);
    }

    static int firstAbove(int start, int x) {
        int v = size + start;
        while (top[v] <= x) {
            while (v % 2 == 1) v /= 2;
            if (v == 0) return n;
            v++;
        }
        while (v < size) {
            v *= 2;
            if (top[v] <= x) v++;
        }
        return v - size;
    }

    // events[t] = {1, i, y} or {2, l, r, x, k}. Return {count, total} for every type 2.
    static List<long[]> vanVisits(int[] load, int[][] events) {
        n = load.length;
        size = 1;
        while (size < n) size *= 2;
        top = new int[2 * size];
        Arrays.fill(top, -1);
        for (int i = 0; i < n; i++) top[size + i] = load[i];
        for (int v = size - 1; v > 0; v--) top[v] = Math.max(top[2 * v], top[2 * v + 1]);
        List<long[]> answers = new ArrayList<>();
        for (int[] e : events) {
            if (e[0] == 1) {
                put(e[1] - 1, e[2]);
                continue;
            }
            int r = e[2], x = e[3], k = e[4], count = 0;
            long total = 0;
            for (int at = e[1] - 1; count < k && at < r; at++) {
                at = firstAbove(at, x);
                if (at >= r) break;
                count++;
                total += top[size + at];
                put(at, 0);  // viz: swap
            }
            answers.add(new long[] {count, total});  // viz: trip
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] load = new int[n];
        for (int i = 0; i < n; i++) load[i] = in.nextInt();
        int[][] events = new int[q][];
        for (int t = 0; t < q; t++) {
            int kind = in.nextInt();
            events[t] = new int[kind == 1 ? 3 : 5];
            events[t][0] = kind;
            for (int j = 1; j < events[t].length; j++) events[t][j] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long[] a : vanVisits(load, events)) sb.append(a[0]).append(' ').append(a[1]).append('\n');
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
