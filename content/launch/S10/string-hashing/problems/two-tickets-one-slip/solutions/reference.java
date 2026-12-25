import java.io.*;
import java.util.*;

public class Main {
    static final long MODP = (1L << 61) - 1;

    static long mulmod(long a, long b) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        long x = (lo & MODP) + ((lo >>> 61) | (hi << 3));
        return x >= MODP ? x - MODP : x;
    }

    // Return the number of pairs of entries that can be mixed up.
    static long closePairs(int m, String[] tickets) {
        long base = 500 + new Random().nextInt(Integer.MAX_VALUE - 1000);
        long[] pw = new long[m + 1];
        pw[0] = 1;
        for (int i = 0; i < m; i++) pw[i + 1] = mulmod(pw[i], base);
        HashMap<String, Long> times = new HashMap<>();
        for (String w : tickets) times.merge(w, 1L, Long::sum);
        HashMap<Long, Long> byHash = new HashMap<>(), holes = new HashMap<>();
        ArrayList<String> words = new ArrayList<>(times.keySet());
        long[] hs = new long[words.size()];
        for (int k = 0; k < hs.length; k++) {
            long h = 0;
            String word = words.get(k);
            for (int i = 0; i < m; i++) h = (mulmod(h, base) + word.charAt(i)) % MODP;
            hs[k] = h;
            byHash.put(h, times.get(word));  // viz: put
        }
        long total = 0;
        for (int k = 0; k < hs.length; k++) {
            String word = words.get(k);
            long h = hs[k], c = times.get(word);
            for (int i = 0; i < m; i++) {
                long key = (h + MODP - mulmod(word.charAt(i), pw[m - 1 - i])) % MODP;
                long old = holes.getOrDefault(key, 0L);
                total += c * old;
                holes.put(key, old + c);
            }
            for (int i = 0; i + 1 < m; i++) {
                int d = word.charAt(i + 1) - word.charAt(i);
                if (d > 0) {
                    long other = (h + mulmod(d, (pw[m - 1 - i] + MODP - pw[m - 2 - i]) % MODP)) % MODP;
                    total += c * byHash.getOrDefault(other, 0L);  // viz: code
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String[] tickets = new String[n];
        for (int i = 0; i < n; i++) tickets[i] = in.next();
        System.out.println(closePairs(m, tickets));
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
