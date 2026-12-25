import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the overlap after letter i (0-indexed). Return the count modulo 1000000007.
    static long countHeadlines(int[] p, long K) {
        long MOD = 1000000007L;
        int n = p.length;
        if (p[0] != 0) return 0;
        int[] s = new int[n];
        for (int i = 1; i < n; i++) {
            if (p[i] > p[i - 1] + 1) return 0;
            s[i] = p[i] > 0 ? s[p[i] - 1] : i;  // viz: letter
        }
        for (int i = 1, j = 0; i < n; i++) {
            while (j > 0 && s[i] != s[j]) j = p[j - 1];
            if (s[i] == s[j]) j++;
            if (j != p[i]) return 0;
        }
        long ways = K % MOD;
        int[] used = new int[n];
        Arrays.fill(used, 1);
        for (int i = 1; i < n; i++) {
            if (p[i - 1] != 0) used[i] = used[p[i - 1]] + (p[p[i - 1]] == 0 ? 1 : 0);
            if (p[i] == 0) ways = ways * (Math.max(0L, K - used[i]) % MOD) % MOD;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long K = in.nextLong();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(countHeadlines(p, K));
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
