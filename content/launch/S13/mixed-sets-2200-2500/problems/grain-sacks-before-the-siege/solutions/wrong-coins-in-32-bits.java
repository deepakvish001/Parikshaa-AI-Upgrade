import java.io.*;
import java.util.*;

public class Main {
    static class Side {
        // bends as {place - shift, weight}, the largest place on top
        PriorityQueue<long[]> bends = new PriorityQueue<>((x, y) -> Long.compare(y[0], x[0]));
        long shift = 0;

        void add(long place, long weight) {
            bends.add(new long[] {place - shift, weight});
        }
    }

    // adds a bend of this weight at 0 and moves the same weight from the top of one side to the other
    static long passOver(Side source, Side target, long weight) {
        long extra = 0;
        source.add(0, weight);
        while (weight > 0) {
            long[] top = source.bends.poll();
            long use = Math.min(top[1], weight), place = top[0] + source.shift;
            extra += use * place;
            long[] there = target.bends.peek();
            if (there[0] == -place - target.shift) there[1] += use;  // the same bend, cut before
            else target.add(-place, use);
            if (top[1] > use) source.bends.add(new long[] {top[0], top[1] - use});
            weight -= use;
        }
        return extra;
    }

    // Fort i has have[i] and needs low[i]..high[i]; toll[i] is for the road between forts i and i + 1.
    static long cheapestSupply(int[] have, int[] low, int[] high, int[] toll) {
        long sum = 0, least = 0, most = 0;
        int n = have.length;
        for (int i = 0; i < n; i++) {
            sum += have[i];
            least += low[i];
            most += high[i];
        }
        if (sum < least || sum > most) return -1;
        final long WALL = 1000000000000000L;
        Side falling = new Side(), rising = new Side();  // rising keeps its places with the opposite sign
        falling.add(0, WALL);
        rising.add(0, WALL);
        long lowest = 0;
        for (int i = 0; i < n; i++) {
            falling.shift += have[i] - high[i];
            rising.shift += low[i] - have[i];
            if (i == n - 1) break;
            long extra = passOver(falling, rising, toll[i]);
            extra += passOver(rising, falling, toll[i]);
            lowest = (int) (lowest + extra);
        }
        for (Side side : List.of(falling, rising)) {
            for (long[] bend : side.bends) {
                if (bend[0] + side.shift > 0) lowest += (bend[0] + side.shift) * bend[1];
            }
        }
        return lowest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] have = new int[n], low = new int[n], high = new int[n], toll = new int[n - 1];
        for (int i = 0; i < n; i++) {
            have[i] = in.nextInt();
            low[i] = in.nextInt();
            high[i] = in.nextInt();
        }
        for (int i = 0; i < n - 1; i++) toll[i] = in.nextInt();
        System.out.println(cheapestSupply(have, low, high, toll));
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
