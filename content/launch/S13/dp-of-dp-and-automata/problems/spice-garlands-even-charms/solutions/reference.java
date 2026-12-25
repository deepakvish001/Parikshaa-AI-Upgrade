import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long powMod(long a, long e) {
        long r = 1;
        for (a %= MOD; e > 0; e >>= 1, a = a * a % MOD) {
            if ((e & 1) == 1) r = r * a % MOD;
        }
        return r;
    }

    static long signedBlocks(int d, int size, long[] rule, long[] traces) {
        long[] value = new long[size];
        value[0] = 1;
        for (int bit = 30; bit >= 0; bit--) {
            if (d >> bit == 0) continue;
            long[] square = new long[2 * size];
            int shift = d >> bit & 1;
            for (int i = 0; i < size; i++) {
                if (value[i] == 0) continue;
                for (int j = 0; j < size; j++) {
                    square[i + j + shift] = (square[i + j + shift] + value[i] * value[j]) % MOD;
                }
            }
            for (int top = 2 * size - 1; top >= size; top--) {
                long x = square[top];
                if (x == 0) continue;
                for (int i = 0; i < size; i++) {
                    square[top - size + i] = (square[top - size + i] + x * rule[i]) % MOD;
                }
            }
            for (int i = 0; i < size; i++) value[i] = square[i];
        }
        long sum = 0;
        for (int i = 0; i < size; i++) sum = (sum + value[i] * traces[i]) % MOD;
        return sum;
    }

    static long evenGarlands(int n, int k, String[] charms) {
        // the automaton: state 0 is "nothing read", odd[s] = an odd number of charms ends in s
        int most = 1;
        for (String charm : charms) most += charm.length();
        int[][] child = new int[most][k];
        for (int[] row : child) Arrays.fill(row, -1);
        int[] odd = new int[most];
        int size = 1;
        for (String charm : charms) {
            int s = 0;
            for (char ch : charm.toCharArray()) {
                int x = ch - 'a';
                if (child[s][x] < 0) child[s][x] = size++;
                s = child[s][x];
            }
            odd[s] ^= 1;
        }
        int[] back = new int[size];
        int[] order = new int[size];
        int filled = 1;
        for (int i = 0; i < filled; i++) {
            int s = order[i];
            for (int x = 0; x < k; x++) {
                int t = child[s][x];
                int other = s > 0 ? child[back[s]][x] : 0;
                if (t < 0) {
                    child[s][x] = other;
                } else {
                    back[t] = other;
                    odd[t] ^= odd[other];
                    order[filled++] = t;
                }
            }
        }

        long[][] step = new long[size][size];
        for (int s = 0; s < size; s++) {
            for (int t : child[s]) step[s][t] = (step[s][t] + (odd[t] == 1 ? MOD - 1 : 1)) % MOD;
        }

        // traces of the first powers: even minus odd blocks of this length
        long[] traces = new long[size + 1];
        traces[0] = size;
        long[][] power = step;
        for (int i = 1; i <= size; i++) {
            long sum = 0;
            for (int s = 0; s < size; s++) sum += power[s][s];
            traces[i] = sum % MOD;  // viz: trace
            long[][] fresh = new long[size][size];
            for (int a = 0; a < size; a++) {
                for (int b = 0; b < size; b++) {
                    if (power[a][b] == 0) continue;
                    for (int c = 0; c < size; c++) {
                        fresh[a][c] = (fresh[a][c] + power[a][b] * step[b][c]) % MOD;
                    }
                }
            }
            power = fresh;
        }

        // Newton's identities: x^size = rule[0] + rule[1] x + ... + rule[size-1] x^(size-1)
        long[] part = new long[size + 1];
        long[] rule = new long[size];
        part[0] = 1;
        for (int i = 1; i <= size; i++) {
            long total = 0;
            for (int j = 1; j <= i; j++) {
                long term = traces[j] * part[i - j] % MOD;
                total = (total + (j % 2 == 1 ? term : MOD - term)) % MOD;
            }
            part[i] = total * powMod(i, MOD - 2) % MOD;
            rule[size - i] = i % 2 == 1 ? part[i] : (MOD - part[i]) % MOD;
        }

        ArrayList<Integer> primes = new ArrayList<>();
        int rest = n;
        for (int q = 2; (long) q * q <= rest; q++) {
            if (rest % q != 0) continue;
            primes.add(q);
            while (rest % q == 0) rest /= q;
        }
        if (rest > 1) primes.add(rest);

        long answer = 0;
        for (int d = 1; (long) d * d <= n; d++) {
            if (n % d != 0) continue;
            int[] blocks = n / d == d ? new int[] {d} : new int[] {d, n / d};
            for (int block : blocks) {
                int times = n / block;
                long turns = times;
                for (int q : primes) {
                    if (times % q == 0) turns -= turns / q;
                }
                long fixed = powMod(k, block);
                if (times % 2 == 1) {
                    fixed = (fixed + signedBlocks(block, size, rule, traces)) % MOD * ((MOD + 1) / 2) % MOD;
                }
                answer = (answer + turns * fixed) % MOD;
            }
        }
        return answer * powMod(n, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int p = in.nextInt();
        String[] charms = new String[p];
        for (int i = 0; i < p; i++) charms[i] = in.next();
        System.out.println(evenGarlands(n, k, charms));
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
