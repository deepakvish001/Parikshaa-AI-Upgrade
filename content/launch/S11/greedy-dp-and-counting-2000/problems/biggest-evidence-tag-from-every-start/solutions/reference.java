import java.io.*;
import java.util.*;

public class Main {
    static long sumBestTags(String s, int k) {
        final long mod = 1000000007L, tenth = 700000005L;
        int n = s.length();
        long[] power = new long[n + 1], suffix = new long[n + 1];
        power[0] = 1;
        for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 10 % mod;
        for (int i = n - 1; i >= 0; i--) suffix[i] = ((s.charAt(i) - '0') * power[n - 1 - i] + suffix[i + 1]) % mod;
        int start = n - k, tail = start + 1;
        int[] run = new int[2 * n + 2];
        int head = n, end = n + 1;
        run[head] = s.charAt(start) - '0';
        long value = run[head], total = 0;
        for (int i = start; i >= 0; i--) {
            int d = s.charAt(i) - '0';
            if (i < start && d >= run[head]) {
                value = (value + d * power[end - head]) % mod;
                run[--head] = d;
                value = (value - run[--end] + mod) * tenth % mod;
            }
            while (tail < n && s.charAt(tail) - '0' <= run[end - 1]) {
                run[end++] = s.charAt(tail) - '0';
                value = (value * 10 + run[end - 1]) % mod;
                tail++;
            }
            total = (total + value * power[n - tail] + suffix[tail]) % mod;  // viz: start
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        System.out.println(sumBestTags(s, k));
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
