import java.io.*;
import java.util.*;

public class Main {
    static long countTorans(int k, String s) {
        final long MOD = 1000000007L;
        int n = s.length();
        long oneWay = 1, bothWays = 1, palins = 1;
        for (int i = 0; i < n; i++) {
            char a = s.charAt(i), b = s.charAt(n - 1 - i);
            if (a == '?') oneWay = oneWay * k % MOD;
            long ways = (a == '?' && b == '?') ? k : (a == b || a == '?' || b == '?') ? 1 : 0;
            bothWays = bothWays * ways % MOD;  // viz: place
            if (i <= n - 1 - i) palins = palins * ways % MOD;
        }
        return ((2 * oneWay - bothWays + palins) % MOD + MOD) % MOD * ((MOD + 1) / 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        String s = in.next();
        System.out.println(countTorans(k, s));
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
