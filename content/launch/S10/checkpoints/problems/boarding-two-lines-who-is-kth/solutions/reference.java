import java.io.*;
import java.util.*;

public class Main {
    static long fromA(long m, long p, long q, long a, long b) {
        long x = m / (a + b) * a + Math.min(m % (a + b), a);
        return Math.max(Math.min(x, p), m - q);
    }

    // Return "A 3" or "B 1": the line and the number.
    static String whoIsKth(long p, long q, long a, long b, long k) {
        long x = fromA(k, p, q, a, b);  // viz: count
        if (x > fromA(k - 1, p, q, a, b)) return "A " + x;
        return "B " + (k - x);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong(), q = in.nextLong(), a = in.nextLong(), b = in.nextLong();
        int n = in.nextInt();
        StringBuilder sb = new StringBuilder();
        while (n-- > 0) sb.append(whoIsKth(p, q, a, b, in.nextLong())).append('\n');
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
