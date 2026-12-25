import java.io.*;
import java.util.*;

public class Main {
    static int lastArrival(int n, long[] have, long[] need) {
        long[] upto = new long[n];
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += need[i];
            upto[i] = total;
        }
        int left = 0, right = n / 2;
        while (left < right) {
            int d = (left + right) / 2;
            long low = Long.MIN_VALUE, high = Long.MAX_VALUE, before = 0;
            for (int i = 0; i < n && low <= high; i++) {
                if (have[i] > 0) {
                    long a = i - d - 1, b = i + d;
                    low = Math.max(low, Math.floorDiv(a, (long) n) * total + upto[(int) Math.floorMod(a, (long) n)] - before);
                    high = Math.min(high, Math.floorDiv(b, (long) n) * total + upto[(int) Math.floorMod(b, (long) n)] - before - have[i]);  // viz: post
                }
                before += have[i];
            }
            if (low <= high) right = d;  // viz: test
            else left = d + 1;
        }
        return left;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] have = new long[n], need = new long[n];
        for (int i = 0; i < n; i++) have[i] = in.nextLong();
        for (int i = 0; i < n; i++) need[i] = in.nextLong();
        System.out.println(lastArrival(n, have, need));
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
