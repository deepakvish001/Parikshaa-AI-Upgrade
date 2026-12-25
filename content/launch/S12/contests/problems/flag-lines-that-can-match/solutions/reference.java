import java.io.*;
import java.util.*;

public class Main {
    static long pack(long a, long b, long c) {
        long off = 1 << 19;
        return ((a + off) << 40) | ((b + off) << 20) | (c + off);
    }
    // Return the number of pieces of s that can be changed into t.
    static long countMatching(String s, String t) {
        int[] want = new int[3], now = new int[3];
        for (int i = 0; i < t.length(); i++) want[t.charAt(i) - 'a'] += i % 2 == 0 ? 1 : -1;
        HashMap<Long, Integer> seen = new HashMap<>();
        seen.put(pack(want[0], want[1], want[2]), 1);
        long total = 0;
        for (int i = 0; i < s.length(); i++) {
            now[s.charAt(i) - 'a'] += i % 2 == 0 ? 1 : -1;
            total += seen.getOrDefault(pack(now[0], now[1], now[2]), 0);  // viz: flag
            int side = i % 2 == 0 ? -1 : 1;
            seen.merge(pack(now[0] + side * want[0], now[1] + side * want[1], now[2] + side * want[2]), 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next(), t = in.next();
        System.out.println(countMatching(s, t));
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
