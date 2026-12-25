import java.io.*;
import java.util.*;

public class Main {
    static long picks;

    static int below(int[] tree, int i) {
        int found = 0;
        for (; i > 0; i &= i - 1) found += tree[i];
        return found;
    }

    // card holds n numbers. Set picks and return the final row.
    static long[] settleCards(int n, long[] card) {
        // TODO: your code here
        return card;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
