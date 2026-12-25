import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long base, long e) {
        long result = 1;
        base %= MOD;
        while (e > 0) {
            if ((e & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        return result;
    }

    static long part(long seats, long kids) {
        if (kids == 0) return 1;
        return (seats + 1 - kids) * power(seats + 1, kids - 1) % MOD;
    }

    // Return the number of favourite lists (mod MOD) that seat everyone and leave seat x empty.
    static long countLists(int s, int c, int x) {
        int front = x - 1, back = s - x;
        int low = Math.max(0, c - back);
        int high = Math.min(c, front);
        if (low > high) return 0;
        long[] inv = new long[high + 2];
        inv[1] = 1;
        for (int i = 2; i <= high; i++) inv[i] = MOD - (MOD / i) * inv[(int) (MOD % i)] % MOD;
        long ways = 1, total = 0;
        for (int j = 0; j <= high; j++) {
            if (j > 0) ways = ways * (c - j + 1) % MOD * inv[j] % MOD;
            if (j >= low) {
                total = (total + ways * part(front, j) % MOD * part(back, c - j)) % MOD;  // viz: split
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int s = in.nextInt(), c = in.nextInt(), x = in.nextInt();
        System.out.println(countLists(s, c, x));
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
