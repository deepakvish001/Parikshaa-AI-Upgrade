import java.io.*;
import java.util.*;

public class Main {
    // memo.get(n) = work(n). It is shared by all queries: work(n) never changes.
    // Only numbers of the form n / (2^i * 3^j) are ever asked for, so the memo stays small.
    static HashMap<Long, Long> memo = new HashMap<>();

    // A bundle of n sheets: n minutes of its own, then the three smaller bundles.
    // The answer for n = 10^15 is about 3.4 * 10^16, so it needs long. The depth is at most about 50.
    static long work(long n) {
        if (n == 0) return 0;
        Long known = memo.get(n);
        if (known != null) return known;
        long res = n + work(n / 2) + work(n / 3) + work(n / 6);
        memo.put(n, res);  // viz: save
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            long n = in.nextLong();
            long ans = work(n);  // viz: answer
            out.append(ans).append('\n');
        }
        System.out.print(out);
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
