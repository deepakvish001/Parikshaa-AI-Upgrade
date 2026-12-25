import java.io.*;
import java.util.*;

public class Main {
    // Five arrays of length n (l[0] and r[0] are not used). Return the smallest cost.
    static long cheapestCalendar(int[] a, int[] p, int[] q, int[] l, int[] r) {
        // {position without the shift, weight}
        PriorityQueue<long[]> left = new PriorityQueue<>((x, y) -> Long.compare(y[0], x[0]));
        PriorityQueue<long[]> right = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        long shiftLeft = 0, shiftRight = 0, best = 0;
        for (int i = 0; i < a.length; i++) {
            if (i > 0) {
                shiftLeft += l[i];
                shiftRight += r[i];
            }
            long day = a[i];
            // cost of being earlier
            long rest = q[i];
            if (rest > 0) right.add(new long[] {day - shiftRight, rest});
            while (rest > 0) {
                long[] top = right.poll();
                long at = top[0] + shiftRight;
                long take = Math.min(rest, top[1]);
                best += take * (day - at);  // viz: early
                left.add(new long[] {at - shiftLeft, take});
                if (top[1] > take) right.add(new long[] {top[0], top[1] - take});
                rest -= take;
            }
            // cost of being later
            rest = p[i];
            if (rest > 0) left.add(new long[] {day - shiftLeft, rest});
            while (rest > 0) {
                long[] top = left.poll();
                long at = top[0] + shiftLeft;
                long take = Math.min(rest, top[1]);
                best += take * (at - day);  // viz: late
                right.add(new long[] {at - shiftRight, take});
                if (top[1] > take) left.add(new long[] {top[0], top[1] - take});
                rest -= take;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], p = new int[n], q = new int[n], l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            p[i] = in.nextInt();
            q[i] = in.nextInt();
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(cheapestCalendar(a, p, q, l, r));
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
