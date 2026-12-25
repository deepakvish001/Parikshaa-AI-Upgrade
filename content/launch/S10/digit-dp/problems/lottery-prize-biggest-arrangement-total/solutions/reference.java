import java.io.*;
import java.util.*;

public class Main {
    // n is N as a string. Return the sum of all prizes modulo 1000000007.
    static long prizeFund(String n) {
        final long mod = 1000000007L;
        int width = n.length();
        long[] power = new long[width + 1];
        long[] ones = new long[width + 1];
        long[] weight = new long[width + 1];
        power[0] = 1;
        for (int i = 1; i <= width; i++) {
            power[i] = power[i - 1] * 10 % mod;
            ones[i] = (ones[i - 1] * 10 + 1) % mod;
        }
        for (int c = 0; c <= width; c++) weight[c] = ones[c] * power[width - c] % mod;
        long total = 0;
        for (int t = 1; t <= 9; t++) {
            long[] loose = new long[width + 2];
            int tight = 0;
            for (int i = 0; i < width; i++) {
                int b = n.charAt(i) - '0';
                for (int c = i + 1; c >= 0; c--)
                    loose[c] = (loose[c] * t + (c > 0 ? loose[c - 1] : 0) * (10 - t)) % mod;
                loose[tight] += Math.min(b, t);
                loose[tight + 1] += Math.max(0, b - t);
                if (b >= t) tight++;
            }
            loose[tight] += 1;
            for (int c = 0; c <= width; c++) total = (total + loose[c] % mod * weight[c]) % mod;  // viz: level
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(prizeFund(in.next()));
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
