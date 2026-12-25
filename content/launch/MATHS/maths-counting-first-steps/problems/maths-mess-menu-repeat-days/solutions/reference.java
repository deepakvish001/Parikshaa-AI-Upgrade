import java.io.*;
import java.util.*;

public class Main {
    // n days, k dishes. Return the plans with a neighbouring repeat, modulo 1000000007.
    static long countRepeatPlans(int n, int k) {
        long mod = 1000000007L;
        long every = 1, none = 1;
        for (int day = 1; day <= n; day++) {
            every = every * k % mod;
            none = none * (day == 1 ? k : k - 1) % mod;  // viz: day
        }
        return (every - none + mod) % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        System.out.println(countRepeatPlans(n, k));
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
