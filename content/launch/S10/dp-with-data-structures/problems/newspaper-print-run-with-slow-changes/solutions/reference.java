import java.io.*;
import java.util.*;

public class Main {
    // a, s, e are 0-based. Return the smallest total loss.
    static long smallestLoss(int n, int up, int down, int[] a, int[] s, int[] e) {
        java.util.PriorityQueue<long[]> left = new java.util.PriorityQueue<>((p, q) -> Long.compare(q[0], p[0]));
        java.util.PriorityQueue<long[]> right = new java.util.PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        long shiftLeft = 0, shiftRight = 0, loss = 0;
        for (int i = 0; i < n; i++) {
            if (i > 0) {
                shiftLeft -= down;
                shiftRight += up;
            }
            long x = a[i], need = e[i];  // viz: day
            left.add(new long[] {x - shiftLeft, need});
            while (need > 0) {
                long[] top = left.peek();
                long point = top[0] + shiftLeft, move = Math.min(top[1], need);
                loss += move * (point - x);
                top[1] -= move;
                if (top[1] == 0) left.poll();
                right.add(new long[] {point - shiftRight, move});
                need -= move;
            }
            need = s[i];
            right.add(new long[] {x - shiftRight, need});
            while (need > 0) {
                long[] top = right.peek();
                long point = top[0] + shiftRight, move = Math.min(top[1], need);
                loss += move * (x - point);
                top[1] -= move;
                if (top[1] == 0) right.poll();
                left.add(new long[] {point - shiftLeft, move});
                need -= move;
            }
            }
        return loss;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int up = in.nextInt();
        int down = in.nextInt();
        int[] a = new int[n];
        int[] s = new int[n];
        int[] e = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            s[i] = in.nextInt();
            e[i] = in.nextInt();
        }
        System.out.println(smallestLoss(n, up, down, a, s, e));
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
