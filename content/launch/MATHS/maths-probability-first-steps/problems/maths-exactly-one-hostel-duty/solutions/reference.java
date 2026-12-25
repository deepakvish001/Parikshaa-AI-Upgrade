import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long x, long y) {
        return y == 0 ? x : gcdOf(y, x % y);
    }

    static long upto(long m, long a, long b, long bothStep) {
        long water = m / a;  // viz: water
        long gate = m / b;  // viz: gate
        long both = m / bothStep;  // viz: both
        return water + gate - 2 * both;
    }

    // Return {p, q}: the probability of exactly one duty.
    static long[] oneDuty(long L, long R, long a, long b) {
        long bothStep = a / gcdOf(a, b) * b;
        long good = upto(R, a, b, bothStep) - upto(L - 1, a, b, bothStep);
        long total = R - L + 1;
        long g = gcdOf(good, total);
        return new long[] {good / g, total / g};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long L = in.nextLong(), R = in.nextLong(), a = in.nextLong(), b = in.nextLong();
        long[] answer = oneDuty(L, R, a, b);
        System.out.println(answer[0] + " " + answer[1]);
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
