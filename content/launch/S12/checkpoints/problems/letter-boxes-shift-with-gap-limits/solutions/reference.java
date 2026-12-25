import java.io.*;
import java.util.*;

public class Main {
    static long cheapestShift(long[] a, int[] w, int[] l, int[] r) {
        PriorityQueue<long[]> left = new PriorityQueue<>((p, q) -> Long.compare(q[0], p[0]));
        PriorityQueue<long[]> right = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        long addLeft = 0, addRight = 0, cost = 0;
        for (int i = 0; i < a.length; i++) {
            if (i > 0) {
                addLeft += l[i - 1];
                addRight += r[i - 1];
            }
            long x = a[i];
            left.add(new long[] {x - addLeft, w[i]});
            long need = w[i];
            while (need > 0) {
                long[] e = left.poll();
                long top = e[0] + addLeft;
                long take = Math.min(e[1], need);
                cost += take * (top - x);  // viz: falling
                right.add(new long[] {top - addRight, take});
                if (e[1] > take) left.add(new long[] {e[0], e[1] - take});
                need -= take;
            }
            right.add(new long[] {x - addRight, w[i]});
            need = w[i];
            while (need > 0) {
                long[] e = right.poll();
                long bottom = e[0] + addRight;
                long take = Math.min(e[1], need);
                cost += take * (x - bottom);  // viz: rising
                left.add(new long[] {bottom - addLeft, take});
                if (e[1] > take) right.add(new long[] {e[0], e[1] - take});
                need -= take;
            }
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        int[] w = new int[n], l = new int[n - 1], r = new int[n - 1];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            w[i] = in.nextInt();
        }
        for (int i = 0; i + 1 < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(cheapestShift(a, w, l, r));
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
