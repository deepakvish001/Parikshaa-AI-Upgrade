import java.io.*;
import java.util.*;

public class Main {
    // to[i] and cost[i] for i = 1..n. Return {pulses, total cost}.
    static long[] cheapestPulses(int n, int[] to, int[] cost) {
        boolean[] fed = new boolean[n + 1];
        boolean[] seen = new boolean[n + 1];
        for (int i = 1; i <= n; i++) fed[to[i]] = true;
        long pulses = 0, total = 0;
        for (int start = 1; start <= n; start++) {
            if (fed[start]) continue;
            pulses++;
            total += cost[start];
            for (int x = start; !seen[x]; x = to[x]) {
                seen[x] = true;  // viz: tail
            }
        }
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            int cheapest = cost[start];
            for (int x = start; !seen[x]; x = to[x]) {
                seen[x] = true;  // viz: loop
                cheapest = Math.min(cheapest, cost[x]);
            }
            pulses++;
            total += cheapest;
        }
        return new long[] {pulses, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] to = new int[n + 1];
        int[] cost = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        for (int i = 1; i <= n; i++) cost[i] = in.nextInt();
        long[] answer = cheapestPulses(n, to, cost);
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
