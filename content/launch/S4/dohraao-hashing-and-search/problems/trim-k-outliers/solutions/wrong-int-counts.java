import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int g = in.nextInt();
        long k = in.nextLong();
        long[][] groups = new long[g][2];
        for (int t = 0; t < g; t++) {
            groups[t][0] = in.nextLong();
            groups[t][1] = in.nextLong();
        }
        Arrays.sort(groups, (a, b) -> Long.compare(a[0], b[0]));
        long[] v = new long[g];
        int[] pre = new int[g + 1];   // Mistake: N can reach 2 * 10^14, far more than an int holds
        for (int t = 0; t < g; t++) {
            v[t] = groups[t][0];
            pre[t + 1] = pre[t] + (int) groups[t][1];
        }
        int m = (int) (pre[g] - k);
        long best = Long.MAX_VALUE;
        int j = 0;
        for (int i = 0; i < g; i++) {
            if (j < i) j = i;
            while (j < g && pre[j + 1] - pre[i] < m) j++;
            if (j == g) break;
            best = Math.min(best, v[j] - v[i]);
        }
        System.out.println(best == Long.MAX_VALUE ? 0 : best);
    }
}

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
