import java.io.*;
import java.util.*;

// Mistake: the right method, but the totals are ints. With 10^5 codes of 1 place there are about
// 4.9 * 10^9 pairs that differ in that place, more than 2^31 - 1, and the count wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        String[] codes = new String[n];
        for (int i = 0; i < n; i++) codes[i] = in.next();
        int total = 0;
        for (int p = 0; p < L; p++) {
            HashMap<String, Integer> cnt = new HashMap<>();
            for (String c : codes) {
                char[] k = c.toCharArray();
                k[p] = '*';
                cnt.merge(new String(k), 1, Integer::sum);
            }
            for (int k : cnt.values()) total += k * (k - 1) / 2;
        }
        HashMap<String, Integer> same = new HashMap<>();
        for (String c : codes) same.merge(c, 1, Integer::sum);
        int eqpairs = 0;
        for (int k : same.values()) eqpairs += k * (k - 1) / 2;
        System.out.println(total - L * eqpairs);
    }
}

// Reads numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
