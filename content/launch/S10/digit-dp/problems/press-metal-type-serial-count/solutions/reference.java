import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[][] choose = new long[45][45];

    static long[] ways(int places, int[] left) {
        long[] f = new long[places + 1];
        f[0] = 1;
        for (int cap : left) {
            for (int have = places; have > 0; have--) {
                long total = f[have];
                for (int j = 1; j <= Math.min(cap, have); j++) total = (total + f[have - j] * choose[have][j]) % MOD;
                f[have] = total;
            }
        }
        return f;
    }

    // n is N as a string, stock has 10 values. Return the count modulo 1000000007.
    static long countSettable(String n, int[] stock) {
        int length = n.length();
        for (int i = 0; i <= length; i++) {
            choose[i][0] = 1;
            for (int j = 1; j <= i; j++) choose[i][j] = (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD;
        }
        int[] left = stock.clone();
        long answer = 0;
        for (int first = 1; first <= 9; first++) {
            if (left[first] == 0) continue;
            left[first]--;
            long[] f = ways(length - 1, left);
            for (int m = 0; m < length - 1; m++) answer = (answer + f[m]) % MOD;
            left[first]++;
        }
        boolean alive = true;
        for (int i = 0; i < length; i++) {
            int here = n.charAt(i) - '0';
            for (int d = i == 0 ? 1 : 0; d < here; d++) {
                if (left[d] > 0) {
                    left[d]--;
                    answer += ways(length - 1 - i, left)[length - 1 - i];
                    left[d]++;
                }
            }
            answer %= MOD;  // viz: place
            if (left[here] == 0) {
                alive = false;
                break;
            }
            left[here]--;
        }
        if (alive) answer++;
        return answer % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String n = in.next();
        int[] stock = new int[10];
        for (int d = 0; d < 10; d++) stock[d] = in.nextInt();
        System.out.println(countSettable(n, stock));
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
