import java.io.*;
import java.util.*;

public class Main {
    // Return how many stretches of s can be erased.
    static long countErasable(String s, int m) {
        HashMap<Long, Long> seen = new HashMap<>();
        seen.put(1L, 1L);
        int sign = 1, shift = 0;
        long total = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == 'R') shift = (shift + sign + m) % m;
            sign = -sign;
            long key = 2L * shift + (sign > 0 ? 1 : 0);
            long here = seen.getOrDefault(key, 0L);
            total += here;  // viz: match
            seen.put(key, here + 1);  // viz: fresh
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int m = in.nextInt();
        String s = in.next();
        System.out.println(countErasable(s, m));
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
