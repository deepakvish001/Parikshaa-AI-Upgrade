import java.io.*;
import java.util.*;

public class Main {
    static long cheapestPasses(int[] days, int[] lengths, int[] prices) {
        int n = days.length, k = lengths.length;
        long[] money = new long[n + 1];
        int[] first = new int[k];
        for (int i = 0; i < n; i++) {
            long best = Long.MAX_VALUE;
            for (int j = 0; j < k; j++) {
                while (days[first[j]] <= days[i] - lengths[j]) first[j]++;
                best = Math.min(best, money[first[j]] + prices[j]);
            }
            money[i + 1] = best;  // viz: day
        }
        return money[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] lengths = new int[k], prices = new int[k];
        for (int j = 0; j < k; j++) {
            lengths[j] = in.nextInt();
            prices[j] = in.nextInt();
        }
        int[] days = new int[n];
        for (int i = 0; i < n; i++) days[i] = in.nextInt();
        System.out.println(cheapestPasses(days, lengths, prices));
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
