import java.io.*;
import java.util.*;

public class Main {
    // w[i] is the wing of the student at place i. Return the number of plans modulo 1000000007.
    static long seatingPlans(int[] w) {
        final long mod = 1000000007;
        int n = w.length;
        long[] before = new long[n + 2];  // before[k] = plans[0] + ... + plans[k - 1]
        before[1] = 1;
        HashMap<Integer, Integer> seen = new HashMap<>();
        int left = 0;
        long plans = 1;
        for (int i = 1; i <= n; i++) {
            int wing = w[i - 1];
            left = Math.max(left, seen.getOrDefault(wing, 0));
            seen.put(wing, i);
            plans = i - 2 >= left ? (before[i - 1] - before[left] + mod) % mod : 0;  // viz: seat
            before[i + 1] = (before[i] + plans) % mod;
        }
        return plans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(seatingPlans(w));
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
