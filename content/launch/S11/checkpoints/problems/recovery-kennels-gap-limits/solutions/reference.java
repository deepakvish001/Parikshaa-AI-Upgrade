import java.io.*;
import java.util.*;

public class Main {
    static long minShift(long[] x, long[] lo, long[] hi) {
        java.util.PriorityQueue<Long> left = new java.util.PriorityQueue<>(java.util.Collections.reverseOrder());
        java.util.PriorityQueue<Long> right = new java.util.PriorityQueue<>();
        long addLeft = 0, addRight = 0, cost = 0;
        for (int i = 0; i < x.length; i++) {
            if (i > 0) {
                addLeft += lo[i - 1];
                addRight += hi[i - 1];
            }
            long p = x[i];
            if (!left.isEmpty() && p < left.peek() + addLeft) {
                long top = left.poll() + addLeft;
                left.add(p - addLeft);
                left.add(p - addLeft);
                right.add(top - addRight);
                cost += top - p;
            } else if (!right.isEmpty() && p > right.peek() + addRight) {
                long top = right.poll() + addRight;
                right.add(p - addRight);
                right.add(p - addRight);
                left.add(top - addLeft);
                cost += p - top;
            } else {
                left.add(p - addLeft);
                right.add(p - addRight);
            }
            long[] flat = {left.peek() + addLeft, right.peek() + addRight};  // viz: kennel
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] x = new long[n], lo = new long[n - 1], hi = new long[n - 1];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        for (int i = 0; i + 1 < n; i++) {
            lo[i] = in.nextLong();
            hi[i] = in.nextLong();
        }
        System.out.println(minShift(x, lo, hi));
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
