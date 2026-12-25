import java.io.*;
import java.util.*;

public class Main {
    static long power(long x, long e, long m) {
        long r = 1 % m;
        for (x %= m; e > 0; e >>= 1, x = x * x % m)
            if ((e & 1) == 1) r = r * x % m;
        return r;
    }

    // Return {zeros, digit} for each query {n[i], k[i]}.
    static long[][] lastBeads(long b, long[] n, long[] k) {
        List<long[]> parts = new ArrayList<>();
        List<long[]> tables = new ArrayList<>();
        long left = b;
        for (long p = 2; left > 1; p++) {
            if (p * p > left) p = left;
            if (left % p != 0) continue;
            long a = 0, q = 1;
            while (left % p == 0) {
                left /= p;
                a++;
                q *= p;
            }
            long phi = q / p * (p - 1);
            long[] table = new long[(int) q];
            table[0] = 1;
            for (int i = 1; i < q; i++) table[i] = table[i - 1] * (i % p != 0 ? i : 1) % q;
            long inverse = power(b / q, phi - 1, q);
            parts.add(new long[] {p, a, q, phi, inverse, b / q * inverse});
            tables.add(table);
        }
        long[][] answers = new long[n.length][2];
        int w = parts.size();
        long[] vs = new long[w], units = new long[w];
        for (int j = 0; j < n.length; j++) {
            long zeros = 1000;
            for (int i = 0; i < w; i++) {
                long p = parts.get(i)[0], a = parts.get(i)[1], q = parts.get(i)[2], phi = parts.get(i)[3];
                long[] table = tables.get(i);
                long[] args = {n[j], k[j], n[j] - k[j]};
                long[] count = new long[3], unit = new long[3];
                for (int s = 0; s < 3; s++) {
                    long m = args[s], c = 0, u = 1, full = 0;
                    while (m > 0) {
                        full += m / q;
                        u = u * table[(int) (m % q)] % q;
                        m /= p;
                        c += m;
                    }
                    if ((full & 1) == 1) u = u * table[(int) q - 1] % q;
                    count[s] = c;
                    unit[s] = u;
                }
                long v = count[0] - count[1] - count[2];  // viz: prime
                vs[i] = v;
                units[i] = unit[0] * power(unit[1] * unit[2], phi - 1, q) % q;
                zeros = Math.min(zeros, v / a);
            }
            long total = 0;
            for (int i = 0; i < w; i++) {
                long p = parts.get(i)[0], a = parts.get(i)[1], q = parts.get(i)[2];
                long rest = units[i] * power(p, vs[i] - a * zeros, q) % q;
                rest = rest * power(parts.get(i)[4], zeros, q) % q;
                total = (total + rest * parts.get(i)[5]) % b;
            }
            answers[j][0] = zeros;
            answers[j][1] = total;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long b = in.nextLong();
        int t = in.nextInt();
        long[] n = new long[t], k = new long[t];
        for (int i = 0; i < t; i++) {
            n[i] = in.nextLong();
            k[i] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long[] answer : lastBeads(b, n, k)) out.append(answer[0]).append(' ').append(answer[1]).append('\n');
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
