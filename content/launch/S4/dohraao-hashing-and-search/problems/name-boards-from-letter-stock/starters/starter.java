import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String name = in.next();
        long[] have = new long[26];   // have[c]: pieces of letter 'a' + c
        for (int c = 0; c < 26; c++) have[c] = in.nextLong();
        long w = in.nextLong();       // blank pieces
        long ans = 0;
        // TODO: the most boards that each show the whole name
        System.out.println(ans);
    }
}

// Reads numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
