import java.io.*;
import java.util.*;

public class Main {
    static long[] deepestSplit(long n, long p) {
        long top = 1;
        int places = 0;
        while (top <= n / p) {
            top *= p;  // viz: place
            places++;
        }
        int stuck = 0;
        for (long rest = n; stuck < places && rest % p == p - 1; rest /= p) stuck++;
        long depth = places - stuck;
        return new long[] {depth, depth > 0 ? n % top + 1 : 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), p = in.nextLong();
            long[] r = deepestSplit(n, p);
            out.append(r[0]).append(' ').append(r[1]).append('\n');
        }
        System.out.print(out);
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
