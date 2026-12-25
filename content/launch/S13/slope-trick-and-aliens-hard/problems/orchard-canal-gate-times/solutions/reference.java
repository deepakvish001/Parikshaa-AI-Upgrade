import java.io.*;
import java.util.*;

public class Main {
    // The true value of a bend point is the stored one plus the offset; the points left of the lowest point are negated.
    static class Part {
        PriorityQueue<Long> before = new PriorityQueue<>(2), after = new PriorityQueue<>(2);
        long boff, aoff;
    }

    // Adds max(0, at - x) and returns how much the lowest value rises.
    static long tilt(PriorityQueue<Long> near, long noff, PriorityQueue<Long> far, long foff, long at) {
        long place = near.peek() + noff;
        if (place >= at) {
            far.add(-at - foff);
            return 0;
        }
        near.poll();
        near.add(at - noff);
        far.add(-place - foff);
        return at - place;
    }

    // Lists are 1-based. Return the smallest number of complaints.
    static long leastShift(int n, int[] wish, int[] parent, int[] low, int[] high) {
        Part[] part = new Part[n + 1];
        for (int v = 1; v <= n; v++) {
            part[v] = new Part();
            part[v].before.add((long) -wish[v]);
            part[v].after.add((long) wish[v]);
        }
        long total = 0;
        for (int v = n; v > 1; v--) {
            Part small = part[v], big = part[parent[v]];  // viz: gate
            small.boff += high[v];
            small.aoff -= low[v];
            if (big.before.size() < small.before.size()) {
                Part t = big;
                big = small;
                small = t;
            }
            for (long x : small.before) total += tilt(big.after, big.aoff, big.before, big.boff, -x - small.boff);
            for (long x : small.after) total += tilt(big.before, big.boff, big.after, big.aoff, -x - small.aoff);
            part[parent[v]] = big;
            part[v] = null;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] wish = new int[n + 1], parent = new int[n + 1], low = new int[n + 1], high = new int[n + 1];
        for (int i = 1; i <= n; i++) wish[i] = in.nextInt();
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            low[i] = in.nextInt();
            high[i] = in.nextInt();
        }
        System.out.println(leastShift(n, wish, parent, low, high));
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
