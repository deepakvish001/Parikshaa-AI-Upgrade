import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // weights[j] belongs to letter j. Return t.length() + 1 numbers, modulo 1000000007.
    static long[] moreKeys(int[] weights, String w, String t) {
        long total = 0;
        for (int c : weights) total += c;
        long[] cost = new long[weights.length];
        for (int j = 0; j < weights.length; j++) {
            long inverse = 1, rest = weights[j], e = MOD - 2;
            for (; e > 0; e >>= 1, rest = rest * rest % MOD)
                if ((e & 1) == 1) inverse = inverse * rest % MOD;
            cost[j] = total * inverse % MOD;
        }
        int m = w.length();
        int[] fail = new int[m + 1];
        long[] head = new long[m + 1];
        long product = 1;
        int state = 0;
        for (int i = 1; i <= m; i++) {
            if (i > 1) {
                while (state > 0 && w.charAt(i - 1) != w.charAt(state)) state = fail[state];
                if (w.charAt(i - 1) == w.charAt(state)) state++;
                fail[i] = state;
            }
            product = product * cost[w.charAt(i - 1) - 'a'] % MOD;
            head[i] = (head[fail[i]] + product) % MOD;  // viz: prefix
        }
        long[] answers = new long[t.length() + 1];
        answers[0] = head[m];
        state = 0;
        for (int i = 0; i < t.length(); i++) {
            if (state < m) {
                while (state > 0 && t.charAt(i) != w.charAt(state)) state = fail[state];
                if (t.charAt(i) == w.charAt(state)) state++;
            }
            answers[i + 1] = (head[m] - head[state] + MOD) % MOD;  // viz: typed
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[] weights = new int[k];
        for (int j = 0; j < k; j++) weights[j] = in.nextInt();
        String w = in.next(), t = in.next();
        StringBuilder out = new StringBuilder();
        for (long x : moreKeys(weights, w, t)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
