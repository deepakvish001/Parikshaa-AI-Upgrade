import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        final int LIMIT = 1000000;
        boolean[] composite = new boolean[LIMIT + 1];
        int[] primes = new int[80000];
        int pc = 0;
        for (int i = 2; i <= LIMIT; i++) {
            if (composite[i]) continue;
            primes[pc++] = i;
            for (long j = (long) i * i; j <= LIMIT; j += i) composite[(int) j] = true;
        }
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long n = Long.parseLong(st.nextToken()), m = Long.parseLong(st.nextToken());
            long x = m, best = -1;
            for (int k = 0; k <= pc && x > 1; k++) {
                long p;
                if (k < pc && (long) primes[k] * primes[k] <= x) p = primes[k];
                else p = x;   // the leftover is 1 prime
                if (x % p != 0) continue;
                int e = 0;
                while (x % p == 0) {
                    x /= p;
                    e++;
                }
                // Bug: builds p, p^2, p^3, ... while pk <= n; pk * p passes 2^63 - 1 and wraps
                long cnt = 0, pk = p;
                int guard = 0;
                while (pk <= n && guard++ < 200) {
                    cnt += n / pk;
                    pk *= p;
                }
                if (best == -1 || cnt / e < best) best = cnt / e;
            }
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}
