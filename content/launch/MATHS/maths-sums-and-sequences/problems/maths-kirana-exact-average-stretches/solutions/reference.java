import java.io.*;
import java.util.*;

public class Main {
    // Return how many stretches of a have average exactly p/q.
    static long countStretches(long p, long q, int[] a) {
        HashMap<Long, Long> seen = new HashMap<>();
        seen.put(0L, 1L);
        long key = 0, found = 0;
        for (int x : a) {
            key += q * x - p;
            found += seen.getOrDefault(key, 0L);  // viz: day
            seen.merge(key, 1L, Long::sum);
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long p = in.nextLong();
        long q = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countStretches(p, q, a));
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
