import java.io.*;
import java.util.*;

public class Main {
    static long bestEarnings(long[] pay) {
        long low = -(1L << 60);
        long free = 0, first = low, second = low, tired = low;
        for (long money : pay) {
            long f = Math.max(free, Math.max(first, tired));  // viz: day
            long a = free + money, b = first + money;
            tired = second;
            free = f;
            first = a;
            second = b;
        }
        return Math.max(Math.max(free, first), Math.max(second, tired));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] pay = new long[n];
        for (int i = 0; i < n; i++) pay[i] = in.nextLong();
        System.out.println(bestEarnings(pay));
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
