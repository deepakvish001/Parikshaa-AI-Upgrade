import java.io.*;
import java.util.*;

public class Main {
    static long countDescents(int n) {
        final long mod = 1000000007L;
        long[] one = new long[n + 1], two = new long[n + 1], three = new long[n + 1];
        long total = 0;
        for (int h = 1; h <= n; h++) {
            one[h] = h == 1 ? 1 : (two[h - 1] + three[h - 1]) % mod;
            if (h >= 2) two[h] = h == 2 ? 1 : (one[h - 2] + three[h - 2]) % mod;
            if (h >= 3) three[h] = h == 3 ? 1 : (one[h - 3] + two[h - 3]) % mod;
            total = (one[h] + two[h] + three[h]) % mod;  // viz: height
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countDescents(in.nextInt()));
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
