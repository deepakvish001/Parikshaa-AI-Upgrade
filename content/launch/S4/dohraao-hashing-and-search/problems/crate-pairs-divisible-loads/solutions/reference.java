import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        // cnt[r] = how many crates leave remainder r when the load is divided by k
        TreeMap<Long, Integer> cnt = new TreeMap<>();
        for (long x : w) {
            long r = x % k;
            cnt.merge(r, 1, Integer::sum);   // viz: count
        }
        long pairs = 0;
        for (Map.Entry<Long, Integer> e : cnt.entrySet()) {
            long r = e.getKey();
            int c = e.getValue();
            long s = (k - r) % k;   // the remainder a partner must leave
            if (r == s) {
                pairs += c / 2;   // viz: self
            } else if (r < s) {
                int other = cnt.getOrDefault(s, 0);
                pairs += Math.min(c, other);   // viz: match
            }
        }
        System.out.println(pairs);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
