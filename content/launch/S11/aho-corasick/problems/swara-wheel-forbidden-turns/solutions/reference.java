import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007;
    static long[][] times(long[][] x, long[][] y) {
        int size = x.length;
        long[][] z = new long[size][size];
        for (int i = 0; i < size; i++)
            for (int j = 0; j < size; j++) {
                long acc = 0;
                for (int t = 0; t < size; t++) acc = (acc + x[i][t] * y[t][j]) % MOD;
                z[i][j] = acc;
            }
        return z;
    }

    static int countWheels(int n, String[] phrases) {
        String swaras = "SRGMPDN";
        int[][] go = new int[16][7];
        boolean[] bad = new boolean[16];
        int count = 1;
        for (String phrase : phrases) {
            int u = 0;
            for (int j = 0; j < phrase.length(); j++) {
                int c = swaras.indexOf(phrase.charAt(j));
                if (go[u][c] == 0) go[u][c] = count++;
                u = go[u][c];
            }
            bad[u] = true;
        }
        int[] fail = new int[count];
        int[] order = new int[count];
        int tail = 1;
        for (int at = 0; at < tail; at++) {
            int u = order[at];
            if (u != 0) bad[u] |= bad[fail[u]];
            for (int c = 0; c < 7; c++) {
                int v = go[u][c];
                if (v != 0) {
                    fail[v] = u != 0 ? go[fail[u]][c] : 0;
                    order[tail++] = v;
                } else if (u != 0) {
                    go[u][c] = go[fail[u]][c];
                }
            }
        }
        int[] safe = new int[count];
        int[] id = new int[count];
        int size = 0;
        for (int u = 0; u < count; u++)
            if (!bad[u]) {
                id[u] = size;
                safe[size++] = u;
            }
        long[][] step = new long[size][size];
        for (int i = 0; i < size; i++)
            for (int c = 0; c < 7; c++) {
                int v = go[safe[i]][c];
                if (!bad[v]) step[i][id[v]]++;
            }
        List<Integer> primes = new ArrayList<>(), divisors = new ArrayList<>();
        int rest = n;
        for (int p = 2; (long) p * p <= rest; p++)
            if (rest % p == 0) {
                primes.add(p);
                while (rest % p == 0) rest /= p;
            }
        if (rest > 1) primes.add(rest);
        for (int d = 1; (long) d * d <= n; d++)
            if (n % d == 0) {
                divisors.add(d);
                if (d != n / d) divisors.add(n / d);
            }
        Collections.sort(divisors);
        Map<Integer, long[][]> powers = new HashMap<>();
        powers.put(1, step);
        long total = 0;
        for (int d : divisors) {
            if (d > 1) {
                int q = 0;
                for (int p : primes)
                    if (d % p == 0) {
                        q = p;
                        break;
                    }
                long[][] base = powers.get(d / q);
                long[][] result = base;
                for (int bit = 30 - Integer.numberOfLeadingZeros(q); bit >= 0; bit--) {
                    result = times(result, result);
                    if ((q >> bit & 1) != 0) result = times(result, base);
                }
                powers.put(d, result);
            }
            long phi = n / d;
            for (int p : primes)
                if ((n / d) % p == 0) phi = phi / p * (p - 1);
            long closed = 0;
            for (int i = 0; i < size; i++) closed += powers.get(d)[i][i];
            total = (total + phi * (closed % MOD)) % MOD;  // viz: divisor
        }
        long inverse = 1, b = n, e = MOD - 2;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) != 0) inverse = inverse * b % MOD;
        return (int) (total * inverse % MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String[] phrases = new String[m];
        for (int i = 0; i < m; i++) phrases[i] = in.next();
        System.out.println(countWheels(n, phrases));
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
