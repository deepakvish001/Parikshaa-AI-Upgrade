import java.io.*;
import java.util.*;

public class Main {
    static long countStretches(String s, long k) {
        int n = s.length();
        long m = k;
        int twos = 0, fives = 0;
        while (m % 2 == 0) { m /= 2; twos++; }
        while (m % 5 == 0) { m /= 5; fives++; }
        long tail = k / m;
        int c = Math.max(twos, fives);
        int longFrom = Math.max(c, 1);
        long[] suf = new long[n + 1];
        long power = 1 % m;
        for (int i = n - 1; i >= 0; i--) {
            suf[i] = ((s.charAt(i) - '0') * power + suf[i + 1]) % m;
            power = power * 10 % m;
        }
        java.util.HashMap<Long, Integer> seen = new java.util.HashMap<>();
        long total = 0;
        for (int r = 1; r <= n; r++) {
            if (r >= longFrom) seen.merge(suf[r - longFrom], 1, Integer::sum);
            long value = 0, place = 1;
            for (int length = 1; length <= c && length <= r; length++) {
                value = (value + (s.charAt(r - length) - '0') * place) % k;
                place = place * 10 % k;
                if (length < longFrom && value == 0) total++;
            }
            if (r >= longFrom && value % tail == 0) total += seen.getOrDefault(suf[r], 0);  // viz: end
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        long k = in.nextLong();
        System.out.println(countStretches(s, k));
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
