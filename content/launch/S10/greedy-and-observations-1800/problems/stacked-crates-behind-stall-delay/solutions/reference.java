import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the crate number (from 1) on top of crate i (index from 0), or 0.
    // Return the smallest possible largest delay.
    static long worstDelay(int[] p, int[] t, int[] d) {
        int n = t.length;
        long[][] order = new long[n][];
        long[] due = new long[n];
        for (int i = 0; i < n; i++) due[i] = d[i];
        for (int i = n - 1; i >= 0; i--)
            if (p[i] > 0) due[p[i] - 1] = Math.min(due[p[i] - 1], due[i] - t[i]);  // viz: pull
        for (int i = 0; i < n; i++) order[i] = new long[] {due[i], i};
        Arrays.sort(order, (x, y) -> x[0] != y[0] ? Long.compare(x[0], y[0]) : Long.compare(x[1], y[1]));
        long time = 0, worst = 0;
        for (long[] e : order) {
            int i = (int) e[1];
            time += t[i];
            worst = Math.max(worst, time - d[i]);  // viz: sort
        }
        return worst;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        int[] t = new int[n];
        int[] d = new int[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextInt();
            t[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        System.out.println(worstDelay(p, t, d));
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
