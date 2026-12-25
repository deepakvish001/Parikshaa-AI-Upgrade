import java.io.*;
import java.util.*;

public class Main {
    static long[] add, low;

    static void pull(int v) {
        int f = 2 * v, g = f + 1;
        add[v] = add[f] + add[g];
        low[v] = Math.max(low[f] + add[g], low[g]);
    }

    // events[i] = {type, i or l, x or r, y or v}. Return the answers of type 2.
    static List<Long> outputLevels(int[] shift, int[] base, int[][] events) {
        int n = shift.length, size = 1;
        while (size < n) size *= 2;
        add = new long[2 * size];
        low = new long[2 * size];
        Arrays.fill(low, -1000000000000000000L);
        for (int i = 0; i < n; i++) {
            add[size + i] = shift[i];
            low[size + i] = base[i];
        }
        for (int v = size - 1; v > 0; v--) pull(v);
        List<Long> answers = new ArrayList<>();
        int[] left = new int[64], right = new int[64];
        for (int[] e : events) {
            if (e[0] == 1) {
                int v = size + e[1] - 1;
                add[v] = e[2];
                low[v] = e[3];
                for (v /= 2; v > 0; v /= 2) pull(v);  // viz: pull
                continue;
            }
            int a = 0, b = 0;
            for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) left[a++] = lo++;
                if ((hi & 1) == 1) right[b++] = --hi;
            }
            while (b > 0) left[a++] = right[--b];
            long level = e[3];
            for (int k = 0; k < a; k++) {
                int v = left[k];
                level = Math.max(level + add[v], low[v]);  // viz: apply
            }
            answers.add(level);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] shift = new int[n], base = new int[n];
        for (int i = 0; i < n; i++) shift[i] = in.nextInt();
        for (int i = 0; i < n; i++) base[i] = in.nextInt();
        int[][] events = new int[q][4];
        for (int[] e : events)
            for (int k = 0; k < 4; k++) e[k] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long a : outputLevels(shift, base, events)) sb.append(a).append('\n');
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
