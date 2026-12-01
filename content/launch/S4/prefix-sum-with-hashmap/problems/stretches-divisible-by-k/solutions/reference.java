import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] a = new long[n + 1];   // a[1..n]; a[0] is not a day
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // cnt[m] = how many earlier prefixes pre[0..i-1] have remainder m; pre[0] = 0 has remainder 0
        HashMap<Long, Integer> cnt = new HashMap<>();
        cnt.put(0L, 1);
        long pre = 0, ans = 0;
        for (int i = 1; i <= n; i++) {
            pre += a[i];
            long rem = Math.floorMod(pre, k);   // Java % can be negative; floorMod is 0..k-1
            int c = cnt.getOrDefault(rem, 0);
            ans += c;   // viz: count
            cnt.put(rem, c + 1);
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
