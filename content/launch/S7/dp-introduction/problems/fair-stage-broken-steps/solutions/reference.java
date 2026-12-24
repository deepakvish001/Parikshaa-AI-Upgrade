import java.io.*;
import java.util.*;

public class Main {
    static int stageWays(int n, int[] broken) {
        boolean[] bad = new boolean[n + 1];
        for (int step : broken) bad[step] = true;
        long[] ways = new long[n + 1];
        ways[0] = 1;
        for (int step = 1; step <= n; step++) {
            if (bad[step]) continue;
            for (int back = 1; back <= 3 && back <= step; back++) ways[step] += ways[step - back];
            ways[step] %= 1000000007;  // viz: fill
        }
        return (int) ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] broken = new int[in.nextInt()];
        for (int i = 0; i < broken.length; i++) broken[i] = in.nextInt();
        System.out.println(stageWays(n, broken));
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
