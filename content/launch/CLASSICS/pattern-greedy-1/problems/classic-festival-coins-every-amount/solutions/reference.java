import java.io.*;
import java.util.*;

public class Main {
    static int fewestCoins(int[] coins, long amount) {
        long reach = 0;
        int used = 0;
        int bought = 0;
        while (reach < amount) {
            if (used < coins.length && coins[used] <= reach + 1) {  // viz: grow
                reach += coins[used];
                used++;
            } else {
                reach += reach + 1;
                bought++;
            }
        }
        return bought;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long amount = in.nextLong();
        int[] coins = new int[m];
        for (int i = 0; i < m; i++) coins[i] = in.nextInt();
        System.out.println(fewestCoins(coins, amount));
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
