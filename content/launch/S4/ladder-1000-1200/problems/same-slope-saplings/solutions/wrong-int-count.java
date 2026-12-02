import java.io.*;
import java.util.*;

// Mistake: the right keys, but the number of pairs is kept in an int. With 10^5 saplings on one
// slope there are 4999950000 pairs, more than 2^31 - 1, so the count wraps around.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Long, Integer> seen = new HashMap<>();
        int ans = 0;
        for (int i = 1; i <= n; i++) {
            long key = in.nextLong() - i;
            int before = seen.getOrDefault(key, 0);
            ans += before;
            seen.put(key, before + 1);
        }
        System.out.println(ans);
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
