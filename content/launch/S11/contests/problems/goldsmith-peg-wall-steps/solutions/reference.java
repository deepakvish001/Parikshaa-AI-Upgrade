import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total cost.
    static long cheapestFix(int n, int lo, int hi, int up, int down, int[] a) {
        PriorityQueue<long[]> left = new PriorityQueue<>((x, y) -> Long.compare(y[0], x[0]));
        PriorityQueue<long[]> right = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        long shiftLeft = 0, shiftRight = 0, total = 0;
        for (int i = 0; i < n; i++) {
            long target = a[i];
            if (i > 0) {
                shiftLeft += lo;
                shiftRight += hi;
            }
            long need = down;
            while (need > 0 && !right.isEmpty() && right.peek()[0] + shiftRight < target) {
                long[] top = right.peek();
                long where = top[0] + shiftRight;
                long move = Math.min(need, top[1]);
                total += move * (target - where);
                top[1] -= move;
                if (top[1] == 0) right.poll();
                left.add(new long[] {where - shiftLeft, move});
                right.add(new long[] {target - shiftRight, move});
                need -= move;
            }
            if (need > 0) left.add(new long[] {target - shiftLeft, need});
            need = up;
            while (need > 0 && !left.isEmpty() && left.peek()[0] + shiftLeft > target) {
                long[] top = left.peek();
                long where = top[0] + shiftLeft;
                long move = Math.min(need, top[1]);
                total += move * (where - target);
                top[1] -= move;
                if (top[1] == 0) left.poll();
                right.add(new long[] {where - shiftRight, move});
                left.add(new long[] {target - shiftLeft, move});
                need -= move;
            }
            if (need > 0) right.add(new long[] {target - shiftRight, need});  // viz: peg
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), lo = in.nextInt(), hi = in.nextInt(), up = in.nextInt(), down = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(cheapestFix(n, lo, hi, up, down, a));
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
