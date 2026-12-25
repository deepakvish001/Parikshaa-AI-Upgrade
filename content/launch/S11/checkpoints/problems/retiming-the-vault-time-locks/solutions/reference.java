import java.io.*;
import java.util.*;

public class Main {
    // t, p, q have n items; a[i] and b[i] are the window between lock i + 1 and lock i + 2. Return the least cost.
    static long leastCost(int[] t, int[] p, int[] q, int[] a, int[] b) {
        PriorityQueue<long[]> left = new PriorityQueue<>((u, v) -> Long.compare(v[0], u[0]));
        PriorityQueue<long[]> right = new PriorityQueue<>((u, v) -> Long.compare(u[0], v[0]));
        long shiftLeft = 0, shiftRight = 0, best = 0;
        for (int i = 0; i < t.length; i++) {
            if (i > 0) {
                shiftLeft += a[i - 1];
                shiftRight += b[i - 1];
            }
            long x = t[i], need = q[i], moved = 0;
            while (need > 0 && !left.isEmpty() && left.peek()[0] + shiftLeft > x) {
                long[] top = left.peek();
                long at = top[0] + shiftLeft, take = Math.min(need, top[1]);
                if (take == top[1]) left.poll();
                else top[1] -= take;
                best += take * (at - x);
                right.add(new long[] {at - shiftRight, take});
                need -= take;
                moved += take;
            }
            if (moved > 0) left.add(new long[] {x - shiftLeft, moved});
            if (need > 0) right.add(new long[] {x - shiftRight, need});
            need = p[i];
            moved = 0;
            while (need > 0 && !right.isEmpty() && right.peek()[0] + shiftRight < x) {
                long[] top = right.peek();
                long at = top[0] + shiftRight, take = Math.min(need, top[1]);
                if (take == top[1]) right.poll();
                else top[1] -= take;
                best += take * (x - at);
                left.add(new long[] {at - shiftLeft, take});
                need -= take;
                moved += take;
            }
            if (moved > 0) right.add(new long[] {x - shiftRight, moved});
            if (need > 0) left.add(new long[] {x - shiftLeft, need});  // viz: lock
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], p = new int[n], q = new int[n], a = new int[n - 1], b = new int[n - 1];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            p[i] = in.nextInt();
            q[i] = in.nextInt();
        }
        for (int i = 0; i + 1 < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        System.out.println(leastCost(t, p, q, a, b));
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
