import java.io.*;
import java.util.*;

public class Main {
    static long batterCups(int n, long a, long b, long p, long q) {
        if (n == 1) return a;
        long before = a, last = b;
        for (int day = 3; day <= n; day++) {
            long today = (p * last + q * before) % 1000000007;  // viz: day
            before = last;
            last = today;
        }
        return last;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long a = in.nextLong(), b = in.nextLong(), p = in.nextLong(), q = in.nextLong();
        System.out.println(batterCups(n, a, b, p, q));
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
