import java.io.*;
import java.util.*;

public class Main {
    static class Choice {
        int cost;
        String name;

        Choice(int cost, String name) {
            this.cost = cost;
            this.name = name;
        }
    }

    // Wrong: d and the daily bill are int. With d = 10^9 and 3 data days, d * days is
    // 3 * 10^9, which wraps around to a negative number and looks like the cheaper plan.
    static Choice choosePlan(int d, int m, int[] used) {
        int days = 0;
        for (int i = 0; i < used.length; i++) {
            if (used[i] == 1) days++;
        }
        int daily = d * days;
        if (daily < m) return new Choice(daily, "DAILY");
        if (m < daily) return new Choice(m, "MONTHLY");
        return new Choice(m, "SAME");
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int d = in.nextInt();
        int m = in.nextInt();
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
