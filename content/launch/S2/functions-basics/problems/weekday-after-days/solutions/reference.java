import java.io.*;
import java.util.*;

public class Main {
    // Turn a day number into its name: 0 is Monday, 6 is Sunday.
    static String dayName(int d) {
        if (d == 0) return "Monday";
        if (d == 1) return "Tuesday";
        if (d == 2) return "Wednesday";
        if (d == 3) return "Thursday";
        if (d == 4) return "Friday";
        if (d == 5) return "Saturday";
        return "Sunday";
    }

    // Every 7 days the week comes back to the same day, so only k % 7 matters.
    // k can be up to 10^18, so it must be long.
    static int dayAfter(int d, long k) {
        int step = (int) (k % 7);      // viz: shrink
        int target = (d + step) % 7;  // viz: wrap
        return target;
    }

    // One test case: read today's day number and k, print the name of the day after k days.
    static void solve(In in, StringBuilder out) throws IOException {
        int d = in.nextInt();
        long k = in.nextLong();
        int target = dayAfter(d, k);
        String name = dayName(target);
        out.append(name).append('\n');  // viz: print
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            solve(in, out);
        }
        System.out.print(out);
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
