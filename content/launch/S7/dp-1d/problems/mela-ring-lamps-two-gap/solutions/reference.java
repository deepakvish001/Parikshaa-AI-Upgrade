import java.io.*;
import java.util.*;

public class Main {
    // The best total on the straight stretch joy[left..right], both ends included.
    static long lineBest(int[] joy, int left, int right) {
        long three = 0, two = 0, one = 0;
        for (int i = left; i <= right; i++) {
            long now = Math.max(one, three + joy[i]);  // viz: stall
            three = two;
            two = one;
            one = now;
        }
        return one;
    }

    static long mostJoy(int[] joy) {
        int n = joy.length;
        long best = lineBest(joy, 2, n - 1);
        best = Math.max(best, joy[0] + lineBest(joy, 3, n - 3));
        if (n > 1) best = Math.max(best, joy[1] + lineBest(joy, 4, n - 2));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] joy = new int[n];
        for (int i = 0; i < n; i++) joy[i] = in.nextInt();
        System.out.println(mostJoy(joy));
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
