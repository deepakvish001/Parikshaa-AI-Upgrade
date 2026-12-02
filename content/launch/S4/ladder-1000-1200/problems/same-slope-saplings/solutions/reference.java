import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Saplings i < j are on one slope when a[j] - a[i] == j - i, that is a[i] - i == a[j] - j.
        // The number of pairs passes 2^31 - 1, so the answer is a long.
        HashMap<Long, Integer> seen = new HashMap<>();
        long ans = 0;
        for (int i = 1; i <= n; i++) {
            long h = in.nextLong();
            long key = h - i;
            int before = seen.getOrDefault(key, 0);
            ans += before;
            seen.put(key, before + 1);  // viz: see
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
