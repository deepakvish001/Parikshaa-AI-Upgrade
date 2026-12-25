import java.io.*;
import java.util.*;

public class Main {
    // Return one K for each value in pots.
    static long[] plotsNeeded(long n, long[] pots) {
        long[] ds = new long[7000];
        long[] phis = new long[7000];
        ds[0] = 1;
        phis[0] = 1;
        int size = 1;
        long rest = n;
        for (long p = 2; rest > 1; p++) {
            if (p * p > rest) p = rest;
            if (rest % p != 0) continue;
            int old = size;
            long power = 1, weight = p - 1;
            while (rest % p == 0) {
                rest /= p;
                power *= p;
                for (int i = 0; i < old; i++) {
                    ds[size] = ds[i] * power;
                    phis[size] = phis[i] * weight;
                    size++;
                }
                weight *= p;
            }
        }
        long[] answer = new long[pots.length];
        for (int j = 0; j < pots.length; j++) {
            long s = pots[j], lo = 1, hi = s;
            while (lo < hi) {
                long mid = (lo + hi) / 2;  // viz: try
                long total = 0;
                for (int i = 0; i < size && total < s; i++) total += phis[i] * (mid / ds[i]);
                if (total >= s) hi = mid;
                else lo = mid + 1;
            }
            answer[j] = lo;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int q = in.nextInt();
        long[] pots = new long[q];
        for (int i = 0; i < q; i++) pots[i] = in.nextLong();
        for (long k : plotsNeeded(n, pots)) System.out.println(k);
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
