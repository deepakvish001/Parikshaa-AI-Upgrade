import java.io.*;
import java.util.*;

public class Main {
    static long toranWays(int n, long m) {
        long single = m, pairEnd = 0;
        for (int flag = 2; flag <= n; flag++) {
            long fresh = (single + pairEnd) * (m - 1) % 1000000007;  // viz: flag
            pairEnd = single;
            single = fresh;
        }
        return (single + pairEnd) % 1000000007;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long m = in.nextLong();
        System.out.println(toranWays(n, m));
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
