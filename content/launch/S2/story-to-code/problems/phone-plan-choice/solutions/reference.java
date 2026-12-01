import java.io.*;
import java.util.*;

public class Main {
    static class Choice {
        long cost;
        String name;

        Choice(long cost, String name) {
            this.cost = cost;
            this.name = name;
        }
    }

    // Count only the days with data: the daily plan charges d for each of them.
    // d * days can reach 3 * 10^10, so every price is a long.
    static Choice choosePlan(long d, long m, int[] used) {
        long days = 0;
        for (int i = 0; i < used.length; i++) {
            if (used[i] == 1) {
                days++;  // viz: count
            }
        }
        long daily = d * days;  // viz: decide
        if (daily < m) return new Choice(daily, "DAILY");
        if (m < daily) return new Choice(m, "MONTHLY");
        return new Choice(m, "SAME");
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long d = in.nextLong();
        long m = in.nextLong();
        int[] used = new int[30];
        for (int i = 0; i < 30; i++) used[i] = in.nextInt();
        Choice c = choosePlan(d, m, used);
        System.out.println(c.cost + " " + c.name);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
