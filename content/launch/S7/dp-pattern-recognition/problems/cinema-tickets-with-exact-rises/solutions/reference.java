import java.io.*;
import java.util.*;

public class Main {
    static long[][][] ways = new long[19][10][20];
    static long upto(long x, int k) {
        if (x == 0) return 0;
        String s = Long.toString(x);
        int n = s.length();
        long total = 0;
        for (int len = 1; len < n; len++)
            for (int first = 1; first < 10; first++) total += ways[len - 1][first][k];
        int used = 0, prevd = 10;
        for (int i = 0; i < n; i++) {
            int cur = s.charAt(i) - '0';
            for (int d = i == 0 ? 1 : 0; d < cur; d++) {
                int need = k - used - (d > prevd ? 1 : 0);
                if (need >= 0) total += ways[n - 1 - i][d][need];
            }
            used += cur > prevd ? 1 : 0;  // viz: place
            prevd = cur;
        }
        return total + (used == k ? 1 : 0);
    }
    static long countTickets(long a, long b, int k) {
        for (int last = 0; last < 10; last++) ways[0][last][0] = 1;
        for (int len = 1; len < 19; len++)
            for (int last = 0; last < 10; last++)
                for (int need = 0; need < 19; need++) {
                    long sum = 0;
                    for (int d = 0; d < 10; d++) {
                        int rest = need - (d > last ? 1 : 0);
                        if (rest >= 0) sum += ways[len - 1][d][rest];
                    }
                    ways[len][last][need] = sum;
                }
        return upto(b, k) - upto(a - 1, k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long a = in.nextLong();
        long b = in.nextLong();
        int k = in.nextInt();
        System.out.println(countTickets(a, b, k));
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
