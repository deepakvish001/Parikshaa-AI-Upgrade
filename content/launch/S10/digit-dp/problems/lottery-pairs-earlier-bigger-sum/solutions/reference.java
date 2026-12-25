import java.io.*;
import java.util.*;

public class Main {
    // n is the number N as a string. Return the count modulo 1000000007.
    static long countUpsets(String n) {
        final long MOD = 1000000007L;
        int off = 9 * n.length();
        int size = 2 * off + 1;
        long[][] ways = new long[4][size];
        ways[2][off] = 1;
        for (char ch : n.toCharArray()) {
            int top = ch - '0';
            long[][] nxt = new long[4][size];
            for (int s = 0; s < 4; s++) {  // viz: state
                int tight = s / 2, less = s % 2;
                long[][] moves = new long[4][19];
                for (int dy = 0; dy <= (tight == 1 ? top : 9); dy++)
                    for (int dx = 0; dx <= (less == 1 ? 9 : dy); dx++) {
                        int t = (tight == 1 && dy == top ? 2 : 0) + (less == 1 || dx < dy ? 1 : 0);
                        moves[t][dx - dy + 9]++;
                    }
                for (int t = 0; t < 4; t++)
                    for (int k = -9; k <= 9; k++) {
                        long weight = moves[t][k + 9];
                        if (weight == 0) continue;
                        for (int j = 0; j < size; j++) {
                            if (j + k < 0 || j + k >= size) continue;
                            nxt[t][j + k] = (nxt[t][j + k] + weight * ways[s][j]) % MOD;
                        }
                    }
            }
            ways = nxt;
        }
        long total = 0;
        for (int s = 1; s < 4; s += 2)
            for (int j = off + 1; j < size; j++) total = (total + ways[s][j]) % MOD;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countUpsets(in.next()));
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
