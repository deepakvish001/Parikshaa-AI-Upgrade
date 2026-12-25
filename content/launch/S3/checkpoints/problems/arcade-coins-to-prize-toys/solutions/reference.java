import java.io.*;
import java.util.*;

public class Main {
    static long[] countPrizes(long m, long c, long w, long p) {
        long games = m / c;  // viz: play
        long tickets = games * w;
        return new long[] {tickets / p, tickets % p};  // viz: trade
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long m = in.nextLong(), c = in.nextLong(), w = in.nextLong(), p = in.nextLong();
            long[] a = countPrizes(m, c, w, p);
            out.append(a[0]).append(' ').append(a[1]).append('\n');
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
