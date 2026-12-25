import java.io.*;
import java.util.*;

public class Main {
    // have has m numbers, rate has m - 1. Return {trades, cards left}.
    static long[] tradeStars(int m, long[] have, long[] rate) {
        long trades = 0, left = 0, carry = 0;
        for (int i = 0; i < m - 1; i++) {
            long c = have[i] + carry;
            carry = c / rate[i];  // viz: level
            trades += carry;
            left += c % rate[i];
        }
        long top = have[m - 1] + carry;
        if (m > 1) {
            trades += top / rate[m - 2];
            top = top / rate[m - 2] + top % rate[m - 2];
        }
        left += top;
        return new long[] {trades, left};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long[] have = new long[m];
        long[] rate = new long[m - 1];
        for (int i = 0; i < m; i++) have[i] = in.nextLong();
        for (int i = 0; i < m - 1; i++) rate[i] = in.nextLong();
        long[] answer = tradeStars(m, have, rate);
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
