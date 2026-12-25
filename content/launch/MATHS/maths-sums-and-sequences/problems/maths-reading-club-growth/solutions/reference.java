import java.io.*;
import java.util.*;

public class Main {
    // a join on day 1, then r times the day before. Return the first day with total >= goal.
    static long firstDay(long a, long r, long goal) {
        if (r == 1) return (goal + a - 1) / a;
        long term = a;
        long total = a;
        long day = 1;
        while (total < goal) {
            day++;
            if (term > (goal - total) / r) break;
            term *= r;
            total += term;  // viz: add
        }
        return day;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        long[] days = new long[t];
        for (int i = 0; i < t; i++) {
            long a = in.nextLong();
            long r = in.nextLong();
            long goal = in.nextLong();
            days[i] = firstDay(a, r, goal);  // viz: club
        }
        StringBuilder out = new StringBuilder();
        for (long day : days) out.append(day).append('\n');
        System.out.print(out);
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
