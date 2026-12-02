import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int g = in.nextInt();
        long k = in.nextLong();
        long[][] groups = new long[g][2];   // (reading, how many times)
        for (int t = 0; t < g; t++) {
            groups[t][0] = in.nextLong();
            groups[t][1] = in.nextLong();
        }
        Arrays.sort(groups, (a, b) -> Long.compare(a[0], b[0]));
        long[] v = new long[g], pre = new long[g + 1];
        // pre[t] = how many readings the first t groups (in sorted order) hold
        for (int t = 0; t < g; t++) {
            v[t] = groups[t][0];
            pre[t + 1] = pre[t] + groups[t][1];
        }
        long m = pre[g] - k;   // how many readings are kept
        long best = Long.MAX_VALUE;
        int j = 0;   // the window is the groups i..j
        for (int i = 0; i < g; i++) {
            if (j < i) j = i;
            while (j < g && pre[j + 1] - pre[i] < m) {
                j++;   // viz: grow
            }
            if (j == g) break;   // fewer than m readings from group i on
            long spread = v[j] - v[i];
            best = Math.min(best, spread);   // viz: window
        }
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
