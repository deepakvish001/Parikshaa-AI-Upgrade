import java.io.*;
import java.util.*;

public class Main {
    static class Cost {
        PriorityQueue<Long> left = new PriorityQueue<>(2);   // bends where f falls, negated
        PriorityQueue<Long> right = new PriorityQueue<>(2);  // bends where f rises
        long moveLeft = 0, moveRight = 0, lowest = 0;

        void addFalling(long a) {  // add max(0, a - x)
            right.add(a - moveRight);
            long r = right.poll() + moveRight;
            left.add(moveLeft - r);
            lowest += a - r;
        }

        void addRising(long a) {  // add max(0, x - a)
            left.add(moveLeft - a);
            long l = moveLeft - left.poll();
            right.add(l - moveRight);
            lowest += l - a;
        }
    }

    // Index 0 is not used; up, low and high start at index 2. Return the least cost.
    static long leastShift(int n, long[] depth, int[] up, long[] low, long[] high) {
        Cost[] state = new Cost[n + 1];
        for (int v = n; v >= 1; v--) {
            Cost mine = state[v];
            state[v] = null;
            if (mine == null) mine = new Cost();
            mine.addFalling(depth[v]);
            mine.addRising(depth[v]);
            long lowest = mine.lowest;  // viz: done
            if (v == 1) return lowest;
            mine.moveLeft -= high[v];
            mine.moveRight -= low[v];
            Cost other = state[up[v]];
            if (other == null) {
                state[up[v]] = mine;
                continue;
            }
            if (other.left.size() < mine.left.size()) {
                Cost t = other;
                other = mine;
                mine = t;
            }
            other.lowest += mine.lowest;
            for (long y : mine.left) other.left.add(y - mine.moveLeft + other.moveLeft);
            for (long y : mine.right) other.right.add(y + mine.moveRight - other.moveRight);
            state[up[v]] = other;
        }
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] depth = new long[n + 1], low = new long[n + 1], high = new long[n + 1];
        int[] up = new int[n + 1];
        for (int i = 1; i <= n; i++) depth[i] = in.nextLong();
        for (int i = 2; i <= n; i++) {
            up[i] = in.nextInt();
            low[i] = in.nextLong();
            high[i] = in.nextLong();
        }
        System.out.println(leastShift(n, depth, up, low, high));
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
