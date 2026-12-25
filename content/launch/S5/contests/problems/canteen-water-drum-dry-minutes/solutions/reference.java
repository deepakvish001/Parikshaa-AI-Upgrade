import java.io.*;
import java.util.*;

public class Main {
    // t[i] and v[i] describe visit i. Return {dry minutes, spilled litres}.
    static long[] drumDay(int C, long T, int n, long[] t, int[] v) {
        long[][] visits = new long[n][];
        for (int i = 0; i < n; i++) visits[i] = new long[] {t[i], v[i]};
        Arrays.sort(visits, (a, b) -> Long.compare(a[0], b[0]));
        long water = C, now = 0, dry = 0, spilled = 0;
        for (long[] visit : visits) {
            long gap = visit[0] - now;
            dry += Math.max(0, gap - water);  // viz: gap
            water = Math.max(0, water - gap);
            water += visit[1];
            spilled += Math.max(0, water - C);
            water = Math.min(water, C);  // viz: pour
            now = visit[0];
        }
        dry += Math.max(0, T - now - water);
        return new long[] {dry, spilled};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int C = in.nextInt();
        long T = in.nextLong();
        int n = in.nextInt();
        long[] t = new long[n];
        int[] v = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextLong();
            v[i] = in.nextInt();
        }
        long[] answer = drumDay(C, T, n, t, v);
        System.out.println(answer[0] + " " + answer[1]);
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
