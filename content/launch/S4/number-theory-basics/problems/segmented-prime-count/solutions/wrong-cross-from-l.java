import java.io.*;
import java.util.*;

// Mistake: starts crossing at the first multiple of p that is >= L, without max(p * p, ...).
// When the window holds a small prime p itself (L <= p), that first multiple is p, and the prime
// is crossed out as if it were composite.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        long[] Ls = new long[t], Rs = new long[t];
        long maxR = 1;
        for (int i = 0; i < t; i++) {
            Ls[i] = in.nextLong();
            Rs[i] = in.nextLong();
            maxR = Math.max(maxR, Rs[i]);
        }
        long top = (long) Math.sqrt((double) maxR);
        while (top * top > maxR) top--;
        while ((top + 1) * (top + 1) <= maxR) top++;
        boolean[] composite = new boolean[(int) top + 1];
        long[] primes = new long[(int) top + 1];
        int np = 0;
        for (int p = 2; p <= top; p++) {
            if (composite[p]) continue;
            primes[np++] = p;
            for (long m = (long) p * p; m <= top; m += p) composite[(int) m] = true;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long L = Ls[i], R = Rs[i];
            boolean[] crossed = new boolean[(int) (R - L + 1)];
            for (int j = 0; j < np; j++) {
                long p = primes[j];
                if (p * p > R) break;
                long start = (L + p - 1) / p * p;
                for (long m = start; m <= R; m += p) crossed[(int) (m - L)] = true;
            }
            if (L == 1) crossed[0] = true;
            int cnt = 0;
            for (boolean c : crossed) if (!c) cnt++;
            out.append(cnt).append('\n');
        }
        System.out.print(out);
    }
}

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
