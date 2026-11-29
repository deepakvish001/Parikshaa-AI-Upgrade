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

    // Return the cheaper plan's cost and its name: "DAILY", "MONTHLY" or "SAME".
    static Choice choosePlan(long d, long m, int[] used) {
        // TODO: your code here
        return new Choice(0, "SAME");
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
