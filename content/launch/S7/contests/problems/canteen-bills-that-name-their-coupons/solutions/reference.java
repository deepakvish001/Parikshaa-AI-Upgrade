import java.io.*;
import java.util.*;

public class Main {
    // v holds the coupon values. Return how many bills exactly one set can pay.
    static int clearBills(int[] v) {
        int sum = 0;
        for (int c : v) sum += c;
        int[] ways = new int[sum + 1];
        ways[0] = 1;
        int top = 0;
        for (int c : v) {
            top += c;
            for (int s = top; s >= c; s--) ways[s] = Math.min(2, ways[s] + ways[s - c]);  // viz: coupon
        }
        int clear = 0;
        for (int s = 1; s <= sum; s++)
            if (ways[s] == 1) clear++;
        return clear;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(clearBills(v));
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
