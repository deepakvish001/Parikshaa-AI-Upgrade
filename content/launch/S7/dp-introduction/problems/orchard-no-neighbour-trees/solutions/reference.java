import java.io.*;
import java.util.*;

public class Main {
    static long bestPick(long[] ripe) {
        long before = 0, last = 0;
        for (long guavas : ripe) {
            long now = Math.max(last, before + guavas);  // viz: tree
            before = last;
            last = now;
        }
        return last;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long[] ripe = new long[in.nextInt()];
        for (int i = 0; i < ripe.length; i++) ripe[i] = in.nextLong();
        System.out.println(bestPick(ripe));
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
