import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 1000000007;

    static int[] exactGroups(int m, int[] a, int[][] orders) {
        int[] code = new int[1 << m];
        int total = 1;
        for (int j = 0; j < m; j++) {
            for (int s = 0; s < (1 << j); s++) code[s | (1 << j)] = code[s] + total;
            total *= 3;
        }
        int[] cnt = new int[total];
        for (int x : a) cnt[code[x]]++;
        for (int step = 1; step < total; step *= 3)
            for (int start = 0; start < total; start += 3 * step)
                for (int i = start; i < start + step; i++) cnt[i + 2 * step] = cnt[i] + cnt[i + step];
        int[] power = new int[a.length + 1];
        power[0] = 1;
        for (int i = 1; i < power.length; i++) power[i] = power[i - 1] * 2 % MOD;
        int[] groups = new int[total];
        for (int i = 0; i < total; i++) groups[i] = (power[cnt[i]] - 1 + MOD) % MOD;
        for (int step = 1; step < total; step *= 3)
            for (int start = 0; start < total; start += 3 * step)
                for (int i = start; i < start + step; i++) {
                    long rest = (long) groups[i + 2 * step] - groups[i] - groups[i + step];
                    groups[i + 2 * step] = (int) ((rest % MOD + MOD) % MOD);
                }
        int[] out = new int[orders.length];
        for (int i = 0; i < orders.length; i++) {
            int x = orders[i][0], y = orders[i][1];
            int ways = (x & ~y) != 0 ? 0 : groups[code[x] + 2 * code[y ^ x]];  // viz: order
            out[i] = ways;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] orders = new int[q][2];
        for (int i = 0; i < q; i++) {
            orders[i][0] = in.nextInt();
            orders[i][1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : exactGroups(m, a, orders)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
