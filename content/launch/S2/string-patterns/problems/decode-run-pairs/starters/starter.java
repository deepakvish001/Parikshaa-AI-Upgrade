import java.io.*;
import java.util.*;

public class Main {
    // s is pairs of a small letter and a number (1 to 10^9), like "r3g2b1".
    // Return the k-th letter (k starts from 1) of the long word that s stands for,
    // without writing that word out. k can be up to 10^14, so it is a long.
    static char kthChar(String s, long k) {
        // TODO: your code here
        return '?';
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            long k = in.nextLong();
            out.append(kthChar(s, k)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.next() (the next word) and in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
