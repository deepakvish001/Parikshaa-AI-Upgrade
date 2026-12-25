import java.io.*;
import java.util.*;

public class Main {
    static long cheapestWatch(int[] cost) {
        long before = 0, last = 0;
        for (int price : cost) {
            long now = price + Math.min(before, last);  // viz: night
            before = last;
            last = now;
        }
        return Math.min(before, last);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cost = new int[n];
        for (int i = 0; i < n; i++) cost[i] = in.nextInt();
        System.out.println(cheapestWatch(cost));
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
