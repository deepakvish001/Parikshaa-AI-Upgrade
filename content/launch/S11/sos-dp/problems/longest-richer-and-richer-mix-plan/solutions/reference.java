import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static int length;
    static long ways;

    static void take(int other, long w) {
        if (other > length) {
            length = other;
            ways = w;
        } else if (other == length) {
            ways = (ways + w) % MOD;
        }
    }

    // Return {length, number of plans modulo 1000000007}.
    static int[] longestPlan(int m, int[] a) {
        int size = 1 << m;
        int[] cnt = new int[size];
        for (int x : a) cnt[x]++;
        int[] lengths = new int[size * m], totals = new int[size * m];
        for (int v = 0; v < size; v++) {
            length = 0;
            ways = 0;
            if (cnt[v] > 0) {
                for (int i = 0; i < m; i++)
                    if ((v >> i & 1) == 1) take(lengths[(v ^ (1 << i)) * m + i], totals[(v ^ (1 << i)) * m + i]);
                ways = (length > 0 ? ways : 1) * cnt[v] % MOD;  // viz: end
                length++;
            }
            for (int i = 0; i < m; i++) {
                lengths[v * m + i] = length;
                totals[v * m + i] = (int) ways;
                if ((v >> i & 1) == 1) take(lengths[(v ^ (1 << i)) * m + i], totals[(v ^ (1 << i)) * m + i]);
            }
        }
        return new int[] {length, (int) ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] answer = longestPlan(m, a);
        System.out.println(answer[0] + " " + answer[1]);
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
