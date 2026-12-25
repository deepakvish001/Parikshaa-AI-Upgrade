import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // state has 0 and 1, note has 0, 1 and ?. Return the total number of moves modulo MOD.
    static long totalMoves(String state, String note) {
        int n = state.length();
        int[] bits = new int[n];
        int carry = 0;
        for (int i = n - 1; i >= 0; i--) {
            if (state.charAt(i) == '1') carry ^= 1;
            bits[i] = carry;  // viz: bit
        }
        // ways[i]: fitting choices for the bits below i; low[b][i]: the sum of them when bit i is b
        long[] power = new long[n + 1], ways = new long[n + 1], here = new long[n + 1];
        long[][] low = new long[2][n + 1];
        power[0] = ways[0] = 1;
        for (int i = 0; i < n; i++) {
            power[i + 1] = power[i] * 2 % MOD;
            here[i + 1] = (here[i] + bits[i] * power[i]) % MOD;
            long[] part = {low[0][i], (low[1][i] + power[i] * ways[i]) % MOD};
            ways[i + 1] = ways[i];
            if (note.charAt(i) == '?') {
                ways[i + 1] = ways[i] * 2 % MOD;
                low[0][i + 1] = low[1][i + 1] = (part[0] + part[1]) % MOD;
            } else {
                int g = note.charAt(i) - '0';
                low[0][i + 1] = part[g];
                low[1][i + 1] = part[1 - g];
            }
        }
        long total = 0;
        for (int i = n - 1; i >= 0; i--) {
            boolean clash = note.charAt(i) != '?' && note.charAt(i) != state.charAt(i);
            if (clash || note.charAt(i) == '?') {
                long mine = here[i + 1] * ways[i] % MOD;
                if (bits[i] == 0) total += (low[1][i] + power[i] * ways[i]) % MOD - mine;
                else total += mine - low[0][i];
            }
            if (clash) break;
        }
        total %= MOD;
        return total < 0 ? total + MOD : total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String state = in.next();
            String note = in.next();
            out.append(totalMoves(state, note)).append('\n');
        }
        System.out.print(out);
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
