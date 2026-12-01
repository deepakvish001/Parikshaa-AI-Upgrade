import java.io.*;
import java.util.*;

public class Main {
    static int cheapestRoster(int[] c, int k) {
        int n = c.length;
        int[] cost = new int[n + 2];
        int[] best = new int[n + 2];  // bug: totals can pass 2147483647 and wrap round
        for (int i = 1; i <= n; i++) cost[i] = c[i - 1];
        int[] dq = new int[n + 2];
        int head = 0, tail = 0;
        dq[tail++] = 0;
        for (int i = 1; i <= n + 1; i++) {
            if (dq[head] < i - k) head++;
            best[i] = cost[i] + best[dq[head]];
            while (tail > head && best[dq[tail - 1]] >= best[i]) tail--;
            dq[tail++] = i;
        }
        return best[n + 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(cheapestRoster(c, k));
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
