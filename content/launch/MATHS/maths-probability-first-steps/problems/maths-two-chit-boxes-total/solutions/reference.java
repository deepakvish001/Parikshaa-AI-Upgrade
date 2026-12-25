import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long x, long y) {
        return y == 0 ? x : gcdOf(y, x % y);
    }

    // Return {p, q}: the probability that the two chits add up to s.
    static long[] totalChance(int a, int b, int s) {
        long good = 0;
        for (int x = 1; x <= a; x++) {
            if (s - x >= 1 && s - x <= b) good++;  // viz: first
        }
        long total = (long) a * b;
        long g = gcdOf(good, total);
        return new long[] {good / g, total / g};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), s = in.nextInt();
        long[] answer = totalChance(a, b, s);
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
