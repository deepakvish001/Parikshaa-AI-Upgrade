import java.io.*;
import java.util.*;

public class Main {
    // ops holds {type, g or r, v}. Return the answers of the type 2 operations.
    static ArrayList<Long> rackTotals(long n, long[][] ops) {
        final long MOD = 1000000007L;
        ArrayList<Long> primes = new ArrayList<>(), found = new ArrayList<>();
        long rest = n;
        for (long d = 2; d * d <= rest; d++) {
            if (rest % d != 0) continue;
            primes.add(d);
            while (rest % d == 0) rest /= d;
        }
        if (rest > 1) primes.add(rest);
        found.add(1L);
        for (long p : primes) {
            int old = found.size();
            for (int i = 0; i < found.size(); i++) {
                long x = found.get(i);
                if (i < old && x % p == 0) continue;
                if (n % (x * p) == 0) found.add(x * p);
            }
        }
        long[] divisors = new long[found.size()], weight = new long[found.size()];
        HashMap<Long, Integer> place = new HashMap<>();
        for (int i = 0; i < divisors.length; i++) {
            divisors[i] = found.get(i);
            place.put(divisors[i], i);
        }
        ArrayList<Long> answers = new ArrayList<>();
        long[] hs = new long[1 << 12], ws = new long[1 << 12];
        for (long[] op : ops) {
            if (op[0] == 1) {
                long g = op[1];
                hs[0] = g;
                ws[0] = op[2];
                int len = 1;
                for (long p : primes) {
                    if ((n / g) % p != 0) continue;
                    for (int i = 0; i < len; i++) {
                        hs[len + i] = hs[i] * p;
                        ws[len + i] = -ws[i];
                    }
                    len *= 2;
                }
                for (int i = 0; i < len; i++) {
                    int at = place.get(hs[i]);
                    weight[at] = (weight[at] + ws[i] + MOD) % MOD;  // viz: pour
                }
            } else {
                long total = 0;
                for (int i = 0; i < divisors.length; i++)
                    total = (total + weight[i] * (op[1] / divisors[i] % MOD)) % MOD;
                answers.add(total);  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int q = in.nextInt();
        long[][] ops = new long[q][3];
        for (long[] op : ops) {
            op[0] = in.nextLong();
            op[1] = in.nextLong();
            if (op[0] == 1) op[2] = in.nextLong();
        }
        for (long x : rackTotals(n, ops)) System.out.println(x);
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
