import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = (1L << 61) - 1;

    static long mulm(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long r = (lo & MOD) + ((lo >>> 61) | (hi << 3));
        return r >= MOD ? r - MOD : r;
    }

    static long countStutters(String[] words) {
        int top = 0;
        for (String w : words) top = Math.max(top, w.length());
        long[] power = new long[top + 1];
        power[0] = 1;
        for (int i = 0; i < top; i++) power[i + 1] = mulm(power[i], 131542391);
        long[][] pre = new long[words.length][];
        HashMap<Long, Integer> seen = new HashMap<>();
        long total = 0;
        for (int w = 0; w < words.length; w++) {
            long[] p = new long[words[w].length() + 1];
            for (int i = 0; i + 1 < p.length; i++) p[i + 1] = (mulm(p[i], 131542391) + words[w].charAt(i)) % MOD;
            int before = seen.getOrDefault(p[p.length - 1], 0);
            total += before;
            seen.put(p[p.length - 1], before + 1);
            pre[w] = p;
        }
        for (long[] p : pre) {
            int n = p.length - 1;
            for (int k = 1; k <= (n - 1) / 2; k++) {
                if (p[k] == (p[n] + MOD - mulm(p[n - k], power[k])) % MOD) {  // viz: ends
                    long middle = (p[n - k] + MOD - mulm(p[k], power[n - 2 * k])) % MOD;
                    total += seen.getOrDefault(middle, 0);  // viz: look
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String[] words = new String[in.nextInt()];
        for (int i = 0; i < words.length; i++) words[i] = in.next();
        System.out.println(countStutters(words));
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
