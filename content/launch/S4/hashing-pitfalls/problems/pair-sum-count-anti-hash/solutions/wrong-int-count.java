import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        HashMap<Long, Integer> cnt = new HashMap<>();
        int ans = 0;   // the pair count can pass 2^31 - 1 and wraps around
        for (int i = 0; i < n; i++) {
            long x = in.nextLong();
            ans += cnt.getOrDefault(k - x, 0);
            cnt.merge(x, 1, Integer::sum);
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
