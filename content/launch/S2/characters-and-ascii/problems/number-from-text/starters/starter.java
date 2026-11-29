import java.io.*;
import java.util.*;

public class Main {
    // Return the number written in s (up to 18 digits, maybe with leading zeros).
    // Build it yourself with c - '0'; do not call Long.parseLong.
    static long toNumber(String s) {
        long n = 0;
        // TODO: your code here
        return n;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            long n = toNumber(in.next());
            out.append(n).append(' ').append(n + 1).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next(), in.nextInt() or in.nextLong().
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
