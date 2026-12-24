import java.io.*;
import java.util.*;

public class Main {
    static int menuPlans(int n) {
        long[] rice = new long[n + 1];
        long[] other = new long[n + 1];
        rice[1] = 1;
        other[1] = 2;
        for (int day = 2; day <= n; day++) {
            rice[day] = other[day - 1];
            other[day] = 2 * (rice[day - 1] + other[day - 1]) % 1000000007;  // viz: day
        }
        return (int) ((rice[n] + other[n]) % 1000000007);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(menuPlans(in.nextInt()));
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
