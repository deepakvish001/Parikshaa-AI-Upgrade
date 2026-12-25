import java.io.*;
import java.util.*;

public class Main {
    static long countStacks(long n, long d, long m) {
        long total = 0;
        long k = 2;
        long rest = n - d;
        while (rest >= 0 && rest / k >= m) {
            if (rest % k == 0) total++;  // viz: rows
            rest -= d * k;
            k++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long d = in.nextLong();
        long m = in.nextLong();
        System.out.println(countStacks(n, d, m));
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
