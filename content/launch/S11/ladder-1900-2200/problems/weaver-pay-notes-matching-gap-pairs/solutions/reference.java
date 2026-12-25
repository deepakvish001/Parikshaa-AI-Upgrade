import java.io.*;
import java.util.*;

public class Main {
    // notes[i] = {a, b, d}: a earns d more than b. Return one number per note, -1 for a thrown-away one.
    static long[] gapPairs(int n, long k, int[][] notes) {
        int[] group = new int[n + 1], size = new int[n + 1], next = new int[n + 1], tail = new int[n + 1];
        long[] wage = new long[n + 1], out = new long[notes.length];
        ArrayList<HashMap<Long, Integer>> seen = new ArrayList<>();
        seen.add(null);
        for (int i = 1; i <= n; i++) {
            group[i] = i;
            size[i] = 1;
            tail[i] = i;
            HashMap<Long, Integer> one = new HashMap<>(2);
            one.put(0L, 1);
            seen.add(one);
        }
        long total = 0;
        int at = 0;
        for (int[] note : notes) {
            int a = note[0], b = note[1];
            long d = note[2];
            int x = group[a], y = group[b];
            if (x == y) {
                if (wage[a] - wage[b] != d) {
                    out[at++] = -1;  // viz: bad
                    continue;
                }
            } else {
                if (size[x] < size[y]) {
                    int t = a;
                    a = b;
                    b = t;
                    t = x;
                    x = y;
                    y = t;
                    d = -d;
                }
                long shift = wage[a] - d - wage[b];
                HashMap<Long, Integer> table = seen.get(x);
                for (int w = y; w != 0; w = next[w]) {
                    long value = wage[w] + shift;
                    total += table.getOrDefault(value - k, 0);
                    if (k != 0) total += table.getOrDefault(value + k, 0);
                }
                for (int w = y; w != 0; w = next[w]) {
                    wage[w] += shift;
                    group[w] = x;
                    table.merge(wage[w], 1, Integer::sum);
                }
                next[tail[x]] = y;
                tail[x] = tail[y];
                size[x] += size[y];
                seen.set(y, null);
            }
            out[at++] = total;  // viz: ok
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long k = in.nextLong();
        int[][] notes = new int[q][3];
        for (int[] t : notes)
            for (int i = 0; i < 3; i++) t[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long x : gapPairs(n, k, notes)) sb.append(x).append('\n');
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
