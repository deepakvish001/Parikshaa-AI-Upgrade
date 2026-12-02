import java.io.*;
import java.util.*;

// Mistake: keeps the running balance in an int. Weights near 10^9 push it past 2^31 - 1, it wraps
// around, and 2 balances that differ by 2^32 look equal, so stretches that are not fair get counted.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);
        int bal = 0;
        long ans = 0;
        for (int i = 1; i <= n; i++) {
            int x = in.nextInt();
            bal += (i % 2 == 1) ? x : -x;
            int before = seen.getOrDefault(bal, 0);
            ans += before;
            seen.put(bal, before + 1);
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
