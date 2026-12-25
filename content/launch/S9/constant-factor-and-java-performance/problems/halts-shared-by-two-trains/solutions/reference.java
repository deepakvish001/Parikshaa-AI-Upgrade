import java.io.*;
import java.util.*;

public class Main {
    // halts[i] is the list of stations of train i + 1. Return the answers of the questions.
    static int[] sharedHalts(int[][] halts, int[] x, int[] y) {
        for (int[] h : halts) Arrays.sort(h);
        HashMap<Long, Integer> done = new HashMap<>(x.length * 2);
        int[] answers = new int[x.length];
        for (int j = 0; j < x.length; j++) {
            int a = Math.min(x[j], y[j]), b = Math.max(x[j], y[j]);
            long key = a * 100000L + b;
            Integer found = done.get(key);
            if (found == null) {
                int[] small = halts[a - 1], large = halts[b - 1];
                if (small.length > large.length) {
                    small = halts[b - 1];
                    large = halts[a - 1];
                }
                int shared = 0;
                for (int s : small)
                    if (Arrays.binarySearch(large, s) >= 0) shared++;
                found = shared;
                done.put(key, found);
            }
            answers[j] = found;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        int[][] halts = new int[m][];
        for (int i = 0; i < m; i++) {
            halts[i] = new int[in.nextInt()];
            for (int t = 0; t < halts[i].length; t++) halts[i][t] = in.nextInt();
        }
        int[] x = new int[q], y = new int[q];
        for (int j = 0; j < q; j++) {
            x[j] = in.nextInt();
            y[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : sharedHalts(halts, x, y)) out.append(answer).append('\n');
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
