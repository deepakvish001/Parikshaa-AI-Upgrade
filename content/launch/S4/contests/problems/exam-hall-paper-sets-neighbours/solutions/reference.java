import java.io.*;
import java.util.*;

public class Main {
    static long samePairs(long r, long c, long k) {
        long pairs = 0;
        if (k == 1) pairs += r * (c - 1);
        if (c % k == 0) pairs += c * (r - 1);
        return pairs;  // viz: hall
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            long r = in.nextLong();
            long c = in.nextLong();
            long k = in.nextLong();
            sb.append(samePairs(r, c, k)).append('\n');
        }
        System.out.print(sb);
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
