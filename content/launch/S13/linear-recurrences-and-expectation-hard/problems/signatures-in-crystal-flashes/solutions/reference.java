import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // the expected time until the first word of the group is seen
    static long firstTime(int[] group, int n, long[][] bets) {
        long[][] rows = new long[n][n + 1];
        for (int a = 0; a < n; a++) {
            for (int b = 0; b < n; b++) rows[a][b] = bets[group[a]][group[b]];
            rows[a][n] = 1;
        }
        for (int col = 0; col < n; col++) {
            int at = col;
            while (rows[at][col] == 0) at++;
            long[] swap = rows[col];
            rows[col] = rows[at];
            rows[at] = swap;
            long inv = power(rows[col][col], MOD - 2);
            for (int b = 0; b <= n; b++) rows[col][b] = rows[col][b] * inv % MOD;
            for (int i = 0; i < n; i++) {
                long f = rows[i][col];
                if (i == col || f == 0) continue;
                for (int b = col; b <= n; b++) rows[i][b] = (rows[i][b] + (MOD - f) * rows[col][b]) % MOD;
            }
        }
        long sum = 0;
        for (long[] row : rows) sum += row[n];
        return power(sum % MOD, MOD - 2);
    }

    static long expectedFlashes(int c, int r, String[] words) {
        int k = words.length, longest = 0;
        long[][] bets = new long[k][k];  // bets[j][i]: ends of word i that are starts of word j
        int[] inside = new int[k];  // the words inside word i
        for (String w : words) longest = Math.max(longest, w.length());
        long[] weight = new long[longest + 1];
        weight[0] = 1;
        for (int i = 1; i <= longest; i++) weight[i] = weight[i - 1] * c % MOD;
        for (int j = 0; j < k; j++) {
            char[] w = words[j].toCharArray();
            int size = w.length, at = 0;
            int[] back = new int[size];
            for (int i = 1; i < size; i++) {
                while (at > 0 && w[at] != w[i]) at = back[at - 1];
                if (w[at] == w[i]) at++;
                back[i] = at;
            }
            for (int i = 0; i < k; i++) {
                at = 0;
                for (char ch : words[i].toCharArray()) {
                    if (at == size) at = back[at - 1];
                    while (at > 0 && w[at] != ch) at = back[at - 1];
                    if (w[at] == ch) at++;
                    if (at == size && i != j) inside[i] |= 1 << j;
                }
                long total = 0;
                for (; at > 0; at = back[at - 1]) total += weight[at];
                bets[j][i] = total % MOD;  // viz: pair
            }
        }
        long[][] choose = new long[k + 1][k + 1];
        for (int a = 0; a <= k; a++) {
            choose[a][0] = 1;
            for (int b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
        }
        long answer = 0;
        int late = k - r + 1;  // the r-th smallest time is the late-th largest
        int[] group = new int[k];
        for (int mask = 1; mask < 1 << k; mask++) {
            int size = Integer.bitCount(mask), n = 0;
            if (size < late) continue;
            for (int i = 0; i < k; i++) if ((mask >> i & 1) == 1 && (inside[i] & mask) == 0) group[n++] = i;
            long part = choose[size - 1][late - 1] * firstTime(group, n, bets) % MOD;
            answer = (answer + ((size - late) % 2 == 1 ? MOD - part : part)) % MOD;  // viz: group
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int c = in.nextInt(), k = in.nextInt(), r = in.nextInt();
        String[] words = new String[k];
        for (int i = 0; i < k; i++) words[i] = in.next();
        System.out.println(expectedFlashes(c, r, words));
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
