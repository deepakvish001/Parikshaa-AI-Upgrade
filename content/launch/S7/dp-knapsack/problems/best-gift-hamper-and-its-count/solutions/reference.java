import java.io.*;
import java.util.*;

public class Main {
    static int[] bestHampers(int n, int B, int[] price, int[] charm) {
        int MOD = 1000000007;
        int[] best = new int[B + 1], ways = new int[B + 1];
        Arrays.fill(ways, 1);
        for (int i = 0; i < n; i++) {
            for (int money = B; money >= price[i]; money--) {
                int got = best[money - price[i]] + charm[i];
                if (got > best[money]) {
                    best[money] = got;
                    ways[money] = ways[money - price[i]];
                } else if (got == best[money]) {
                    ways[money] = (ways[money] + ways[money - price[i]]) % MOD;
                }
            }
            int now = best[B];  // viz: item
        }
        return new int[] {best[B], ways[B]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int B = in.nextInt();
        int[] price = new int[n], charm = new int[n];
        for (int i = 0; i < n; i++) {
            price[i] = in.nextInt();
            charm[i] = in.nextInt();
        }
        int[] a = bestHampers(n, B, price, charm);
        System.out.println(a[0] + " " + a[1]);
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
