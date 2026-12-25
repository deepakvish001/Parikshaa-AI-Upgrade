import java.io.*;
import java.util.*;

public class Main {
    // roads[k] = {u, v}, villages are 1..n. Return the smallest total.
    static long cheapestOpening(int n, long[] weight, int[][] roads) {
        int[] near = new int[n];
        for (int[] road : roads) {
            near[road[0] - 1] |= 1 << (road[1] - 1);
            near[road[1] - 1] |= 1 << (road[0] - 1);
        }
        long[] best = new long[1 << n];
        for (int mask = 1; mask < (1 << n); mask++) {
            long low = Long.MAX_VALUE;
            int rest = mask;
            while (rest != 0) {
                int group = rest & -rest, todo = group;
                long total = 0;
                while (todo != 0) {
                    int i = Integer.numberOfTrailingZeros(todo);
                    todo &= todo - 1;
                    total += weight[i];
                    int fresh = near[i] & mask & ~group;
                    group |= fresh;
                    todo |= fresh;
                }
                rest &= ~group;
                for (int members = group; members != 0; members &= members - 1) {
                    int bit = members & -members;
                    low = Math.min(low, best[mask ^ bit] + total);
                }
            }
            best[mask] = low;  // viz: set
        }
        return best[(1 << n) - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] weight = new long[n];
        for (int i = 0; i < n; i++) weight[i] = in.nextLong();
        int[][] roads = new int[m][2];
        for (int[] road : roads) {
            road[0] = in.nextInt();
            road[1] = in.nextInt();
        }
        System.out.println(cheapestOpening(n, weight, roads));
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
