import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static final long LIMIT = 8 * MOD * MOD;

    static long add(long sum, long product) {
        sum += product;
        return sum >= LIMIT ? sum - LIMIT : sum;
    }

    // The last k codes, `days` days later.
    static long[] advance(long[] rule, long[] window, long days) {
        int k = rule.length;
        long[] poly = new long[k];
        poly[0] = 1;
        for (int bit = Math.max(0, 63 - Long.numberOfLeadingZeros(days)); bit >= 0; bit--) {
            int shift = (int) (days >> bit & 1);
            long[] wide = new long[2 * k];
            for (int i = 0; i < k; i++) {
                if (poly[i] == 0) continue;
                for (int j = 0; j < k; j++) wide[i + j + shift] = add(wide[i + j + shift], poly[i] * poly[j]);
            }
            for (int i = 2 * k - 1; i >= k; i--) {
                long top = wide[i] % MOD;
                if (top == 0) continue;
                for (int j = 1; j <= k; j++) wide[i - j] = add(wide[i - j], top * rule[j - 1]);
            }
            for (int i = 0; i < k; i++) poly[i] = wide[i] % MOD;  // viz: bit
        }
        long[] codes = Arrays.copyOf(window, 2 * k), later = new long[k];
        for (int n = k; n < 2 * k - 1; n++) {
            long sum = 0;
            for (int j = 1; j <= k; j++) sum = add(sum, rule[j - 1] * codes[n - j]);
            codes[n] = sum % MOD;
        }
        for (int i = 0; i < k; i++) {
            long sum = 0;
            for (int j = 0; j < k; j++) sum = add(sum, poly[j] * codes[i + j]);
            later[i] = sum % MOD;
        }
        return later;
    }

    // visits[i] = {day, value}, days increasing. Return the code of day d.
    static long vatOnDay(long[] rule, long[] first, long[][] visits, long d) {
        int k = rule.length;
        if (d <= k) return first[(int) d - 1];
        long today = k;
        long[] window = first;
        for (long[] visit : visits) {
            window = advance(rule, window, visit[0] - today);
            window[k - 1] = visit[1];
            today = visit[0];
        }
        return advance(rule, window, d - today)[k - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), m = in.nextInt();
        long d = in.nextLong();
        long[] rule = new long[k], first = new long[k];
        for (int i = 0; i < k; i++) rule[i] = in.nextLong();
        for (int i = 0; i < k; i++) first[i] = in.nextLong();
        long[][] visits = new long[m][2];
        for (long[] v : visits) {
            v[0] = in.nextLong();
            v[1] = in.nextLong();
        }
        System.out.println(vatOnDay(rule, first, visits, d));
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
