import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n + 1];   // a[1..n]; a[0] is not a reading
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // bal = (odd readings) - (even readings) among a[1..i]; a stretch is balanced when the
        // balance before it equals the balance after it.
        // cnt[b] = how many earlier balances bal[0..i-1] equal b; bal[0] = 0 gives {0: 1}
        HashMap<Integer, Integer> cnt = new HashMap<>();
        cnt.put(0, 1);
        int bal = 0;
        long ans = 0;
        for (int i = 1; i <= n; i++) {
            bal += (a[i] % 2 != 0) ? 1 : -1;   // odd: +1, even: -1 (-7 % 2 is -1, still odd)
            int c = cnt.getOrDefault(bal, 0);
            ans += c;   // viz: count
            cnt.put(bal, c + 1);
        }
        System.out.println(ans);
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
