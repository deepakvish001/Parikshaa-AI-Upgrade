import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the number of stretches in an int. With n = 2 * 10^5 the count can reach about
    // 2 * 10^10, far above 2^31 - 1, and it wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        HashMap<Long, Integer> cnt = new HashMap<>();
        cnt.put(0L, 1);
        long pre = 0;
        int ans = 0;
        for (int i = 1; i <= n; i++) {
            pre += in.nextLong();
            long rem = Math.floorMod(pre, k);
            int c = cnt.getOrDefault(rem, 0);
            ans += c;
            cnt.put(rem, c + 1);
        }
        System.out.println(ans);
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
