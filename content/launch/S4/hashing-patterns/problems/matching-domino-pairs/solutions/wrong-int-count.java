import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the number of pairs in an int. 2 * 10^5 equal tiles make 19999900000 pairs,
    // more than 2^31 - 1, so the count wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
        int pairs = 0;
        for (int i = 0; i < n; i++) {
            long a = in.nextLong(), b = in.nextLong();
            long key = Math.min(a, b) * 1000000001L + Math.max(a, b);
            int seen = cnt.getOrDefault(key, 0);
            pairs += seen;
            cnt.put(key, seen + 1);
        }
        System.out.println(pairs);
    }
}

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
