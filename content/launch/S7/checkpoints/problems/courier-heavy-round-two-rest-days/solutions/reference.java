import java.io.*;
import java.util.*;

public class Main {
    static long bestPay(long[] light, long[] heavy) {
        long three = 0, two = 0, one = 0;
        for (int i = 0; i < light.length; i++) {
            long now = Math.max(one + light[i], three + heavy[i]);
            three = two; two = one; one = now;  // viz: day
        }
        return one;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] light = new long[n], heavy = new long[n];
        for (int i = 0; i < n; i++) light[i] = in.nextLong();
        for (int i = 0; i < n; i++) heavy[i] = in.nextLong();
        System.out.println(bestPay(light, heavy));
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
