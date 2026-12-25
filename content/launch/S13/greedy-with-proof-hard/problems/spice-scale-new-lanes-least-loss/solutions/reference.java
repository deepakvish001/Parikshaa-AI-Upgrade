import java.io.*;
import java.util.*;

public class Main {
    // lanes[c][j] is the pair {t, w} of farmer j of lane c, front first. Return one value for each c.
    static long[] leastLosses(int[][][] lanes) {
        int k = lanes.length, all = 0;
        for (int[][] lane : lanes) all += lane.length;
        long[] time = new long[all], weight = new long[all], inside = new long[k];
        int[] first = new int[k + 1];
        int size = 0;
        for (int c = 0; c < k; c++) {
            long clock = 0;
            for (int[] farmer : lanes[c]) {
                long t = farmer[0], w = farmer[1];
                clock += t;
                inside[c] += clock * w;
                while (size > first[c] && weight[size - 1] * t < w * time[size - 1]) {
                    size--;
                    t += time[size];
                    w += weight[size];
                }
                time[size] = t;
                weight[size] = w;
                size++;
            }
            first[c + 1] = size;
        }
        Integer[] order = new Integer[size];
        for (int i = 0; i < size; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Long.compare(weight[y] * time[x], weight[x] * time[y]));
        int[] rank = new int[size];
        for (int p = 0; p < size; p++) rank[order[p]] = p + 1;
        long[] times = new long[size + 1], weights = new long[size + 1], answers = new long[k];
        long total = 0, allWeight = 0;
        for (int c = 0; c < k; c++) {
            total += inside[c];
            for (int i = first[c]; i < first[c + 1]; i++) {
                long before = 0, weightBefore = 0;
                for (int x = rank[i]; x > 0; x &= x - 1) {
                    before += times[x];
                    weightBefore += weights[x];
                }
                total += before * weight[i] + time[i] * (allWeight - weightBefore);
            }
            for (int i = first[c]; i < first[c + 1]; i++) {
                allWeight += weight[i];
                for (int x = rank[i]; x <= size; x += x & -x) {
                    times[x] += time[i];
                    weights[x] += weight[i];
                }
            }
            answers[c] = total;  // viz: lane
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[][][] lanes = new int[k][][];
        for (int c = 0; c < k; c++) {
            lanes[c] = new int[in.nextInt()][2];
            for (int[] farmer : lanes[c]) {
                farmer[0] = in.nextInt();
                farmer[1] = in.nextInt();
            }
        }
        StringBuilder out = new StringBuilder();
        for (long x : leastLosses(lanes)) out.append(x).append('\n');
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
