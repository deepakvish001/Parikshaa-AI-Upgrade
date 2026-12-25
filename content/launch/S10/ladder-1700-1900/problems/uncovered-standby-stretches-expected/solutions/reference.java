import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long power(long b, long e) {
        long out = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) out = out * b % M;
        return out;
    }

    static long expectedStretches(int days, int[][] pilots) {
        long[] chance = new long[101], back = new long[101];
        long inv100 = power(100, M - 2);
        for (int p = 0; p <= 100; p++) chance[p] = p * inv100 % M;
        for (int p = 1; p <= 100; p++) back[p] = 100 * power(p, M - 2) % M;
        ArrayList<int[]> events = new ArrayList<>();
        events.add(new int[] {1, 0, 0});
        for (int[] x : pilots) {
            events.add(new int[] {x[0], 1, x[2]});
            if (x[1] < days) events.add(new int[] {x[1] + 1, -1, x[2]});
        }
        events.sort((u, v) -> Integer.compare(u[0], v[0]));
        long total = 0, previous = 0, product = 1;
        int zeros = 0, i = 0;
        while (i < events.size()) {
            int day = events.get(i)[0], sure = 0;
            long started = 1;
            while (i < events.size() && events.get(i)[0] == day) {
                int kind = events.get(i)[1], p = events.get(i)[2];
                if (kind == 1) {
                    if (p == 0) {
                        zeros++;
                        sure++;
                    } else {
                        product = product * chance[p] % M;
                        started = started * chance[p] % M;
                    }
                } else if (kind == -1) {
                    if (p == 0) zeros--;
                    else product = product * back[p] % M;
                }
                i++;
            }
            long now = zeros > 0 ? 0 : product;
            long both = sure > 0 ? 0 : previous * started % M;
            total = (total + now - both + M) % M;  // viz: day
            previous = now;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int days = in.nextInt(), n = in.nextInt();
        int[][] pilots = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) pilots[i][j] = in.nextInt();
        System.out.println(expectedStretches(days, pilots));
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
