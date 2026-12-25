import java.io.*;
import java.util.*;

public class Main {
    static final int V = 10001;
    static final int S = 100;

    static void put(int[][] t, int v, int by) {
        t[0][v] += by;
        t[1][v / S] += by;
    }

    static void tell(List<int[][]> told, List<int[]> times, int[][] table) {
        int last = told.size() - 1;
        if (last >= 0 && told.get(last) == table) times.get(last)[0]++;
        else {
            told.add(table);
            times.add(new int[] {1});
        }
    }

    static int above(int[][] table, int t) {
        int s = 0, cut = t / S;
        for (int b = cut + 1; b <= (V - 1) / S; b++) s += table[1][b];
        for (int v = t + 1; v < Math.min(V, (cut + 1) * S); v++) s += table[0][v];
        return s;
    }

    static int below(int[][] table, int t) {
        int s = 0, cut = t / S;
        for (int b = 0; b < cut; b++) s += table[1][b];
        for (int v = cut * S; v < t; v++) s += table[0][v];
        return s;
    }

    // value[v] is the coin of hall v (value[0] is unused). Corridor i goes from[i] -> to[i]; change j is (x[j], w[j]).
    static long[] risingCounts(int[] start, int[] from, int[] to, int[] x, int[] w) {
        int[] value = start.clone();
        int n = value.length - 1, m = from.length;
        int[] outStart = new int[n + 2], inStart = new int[n + 2];
        for (int i = 0; i < m; i++) {
            outStart[from[i] + 1]++;
            inStart[to[i] + 1]++;
        }
        for (int v = 1; v <= n + 1; v++) {
            outStart[v] += outStart[v - 1];
            inStart[v] += inStart[v - 1];
        }
        int[] ahead = new int[m], behind = new int[m], outAt = outStart.clone(), inAt = inStart.clone();
        for (int i = 0; i < m; i++) {
            ahead[outAt[from[i]]++] = to[i];
            behind[inAt[to[i]]++] = from[i];
        }
        int limit = 2 * (int) Math.sqrt(m) + 1;
        int[][][] outTable = new int[n + 1][][], inTable = new int[n + 1][][];
        List<List<int[][]>> told = new ArrayList<>();
        List<List<int[]>> times = new ArrayList<>();
        for (int v = 0; v <= n; v++) {
            told.add(new ArrayList<>());
            times.add(new ArrayList<>());
        }
        for (int h = 1; h <= n; h++) {
            if (outStart[h + 1] - outStart[h] + inStart[h + 1] - inStart[h] <= limit) continue;
            outTable[h] = new int[][] {new int[V], new int[V / S + 1]};
            inTable[h] = new int[][] {new int[V], new int[V / S + 1]};
            for (int k = outStart[h]; k < outStart[h + 1]; k++) {
                put(outTable[h], value[ahead[k]], 1);
                tell(told.get(ahead[k]), times.get(ahead[k]), outTable[h]);
            }
            for (int k = inStart[h]; k < inStart[h + 1]; k++) {
                put(inTable[h], value[behind[k]], 1);
                tell(told.get(behind[k]), times.get(behind[k]), inTable[h]);
            }
        }
        long rising = 0;
        for (int i = 0; i < m; i++) if (value[to[i]] > value[from[i]]) rising++;
        long[] answers = new long[x.length];
        for (int j = 0; j < x.length; j++) {
            int v = x[j], now = w[j], old = value[v];
            if (outTable[v] != null) {
                rising += above(outTable[v], now) + below(inTable[v], now) - above(outTable[v], old) - below(inTable[v], old);
            } else {
                for (int k = outStart[v]; k < outStart[v + 1]; k++) {
                    int u = value[ahead[k]];
                    rising += (u > now ? 1 : 0) - (u > old ? 1 : 0);
                }
                for (int k = inStart[v]; k < inStart[v + 1]; k++) {
                    int u = value[behind[k]];
                    rising += (u < now ? 1 : 0) - (u < old ? 1 : 0);
                }
            }
            value[v] = now;
            for (int k = 0; k < told.get(v).size(); k++) {
                int c = times.get(v).get(k)[0];
                put(told.get(v).get(k), old, -c);
                put(told.get(v).get(k), now, c);
            }
            answers[j] = rising;  // viz: change
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[] value = new int[n + 1], from = new int[m], to = new int[m], x = new int[q], w = new int[q];
        for (int i = 1; i <= n; i++) value[i] = in.nextInt();
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            x[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long v : risingCounts(value, from, to, x, w)) sb.append(v).append('\n');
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
