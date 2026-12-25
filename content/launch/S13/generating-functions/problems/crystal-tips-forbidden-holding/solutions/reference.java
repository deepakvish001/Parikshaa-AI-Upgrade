import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    // questions[i] = {n, k, r}. Return the answer to every question.
    static long[] countCrystals(int[][] questions) {
        int top = 1;
        for (int[] q : questions) top = Math.max(top, q[0]);
        long[] fact = new long[top + 1], back = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
        back[top] = 1;
        for (long b = fact[top], e = MOD - 2; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) back[top] = back[top] * b % MOD;
        for (int i = top; i > 0; i--) back[i - 1] = back[i] * i % MOD;
        long[] answers = new long[questions.length];
        for (int x = 0; x < questions.length; x++) {
            int n = questions[x][0], k = questions[x][1], inner = n - k;
            long r = questions[x][2], total = 0;
            for (int j = 0; j <= inner; j++) {
                int u = inner - j;
                long left = n - 1 - r * j - u;  // what is left after 1 for each free number
                if (left < 0) break;
                int extra = (int) left;
                long ways = extra == 0 ? 1 : 0;
                if (u > 0) ways = fact[extra + u - 1] * back[extra] % MOD * back[u - 1] % MOD;
                long term = ways * back[j] % MOD * back[u] % MOD;
                total += j % 2 == 0 ? term : MOD - term;  // viz: exact
            }
            // rows: C(n, k) * inner! * total, and one of n turns is a crystal
            answers[x] = fact[n - 1] * back[k] % MOD * (total % MOD) % MOD;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[][] questions = new int[t][3];
        for (int[] q : questions) for (int i = 0; i < 3; i++) q[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : countCrystals(questions)) out.append(x).append('\n');
        System.out.print(out);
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
