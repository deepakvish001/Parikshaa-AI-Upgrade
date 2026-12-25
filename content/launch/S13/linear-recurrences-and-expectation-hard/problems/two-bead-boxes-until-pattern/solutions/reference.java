import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // 1 / probability of every colour of a box
    static long[] oddsOf(int[] box) {
        long total = 0;
        for (int w : box) total += w;
        long[] odds = new long[box.length];
        for (int c = 0; c < box.length; c++) odds[c] = total * power(box[c], MOD - 2) % MOD;
        return odds;
    }

    // boxA[c - 1] and boxB[c - 1] are the weights of colour c. Return the expectation modulo MOD.
    static long expectedBeads(int[] pattern, int[] boxA, int[] boxB) {
        int n = pattern.length;
        long[][] odds = {oddsOf(boxA), oddsOf(boxB)};
        // coin[s][j]: what 1 coin becomes over the first j beads if the first one comes from box s
        long[][] coin = new long[2][n + 1];
        coin[0][0] = coin[1][0] = 1;
        for (int i = 0; i < n; i++)
            for (int s = 0; s < 2; s++) coin[s][i + 1] = coin[s][i] * odds[(s + i) % 2][pattern[i] - 1] % MOD;  // viz: coin
        int[] link = new int[n + 1];
        for (int i = 1, j = 0; i < n; i++) {
            while (j > 0 && pattern[i] != pattern[j]) j = link[j];
            if (pattern[i] == pattern[j]) j++;
            link[i + 1] = j;
        }
        // money[last][start]: 0 is box A, 1 is box B
        long[][] money = new long[2][2];
        for (int j = n; j > 0; j = link[j])
            for (int last = 0; last < 2; last++) {
                int start = (last + j + 1) % 2;
                money[last][start] = (money[last][start] + coin[start][j]) % MOD;  // viz: border
            }
        // x = P(last bead from A) = (players from A) - (players from B)
        long gainA = (money[0][0] - money[0][1] + MOD) % MOD;
        long gainB = (money[1][0] - money[1][1] + MOD) % MOD;
        long x = gainB * power((1 - gainA + gainB + MOD) % MOD, MOD - 2) % MOD;
        long lastA = (money[0][0] + money[0][1]) % MOD, lastB = (money[1][0] + money[1][1]) % MOD;
        return (x * lastA + (MOD + 1 - x) * lastB) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] pattern = new int[n], boxA = new int[m], boxB = new int[m];
        for (int i = 0; i < n; i++) pattern[i] = in.nextInt();
        for (int i = 0; i < m; i++) boxA[i] = in.nextInt();
        for (int i = 0; i < m; i++) boxB[i] = in.nextInt();
        System.out.println(expectedBeads(pattern, boxA, boxB));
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
