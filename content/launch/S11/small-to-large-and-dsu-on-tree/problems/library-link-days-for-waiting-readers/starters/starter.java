import java.io.*;
import java.util.*;

public class Main {

    // holding j: (hb[j], ht[j]); reader i: (rb[i], rt[i]); link of day d: (a[d-1], b[d-1]).
    static int[] servedDays(int n, int[] hb, int[] ht, int[] rb, int[] rt, int[] a, int[] b) {
        // TODO: your code here
        return new int[rb.length];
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
