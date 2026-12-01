import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the card hung after card i (0 = none) and ch[i] is the letter on card i. Return true if the
    // banner from head reads the same both ways after removing at most one card. Leave the links as you found them.
    static boolean canFixWithOne(int[] nxt, char[] ch, int n, int head) {
        // TODO: your code here
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
