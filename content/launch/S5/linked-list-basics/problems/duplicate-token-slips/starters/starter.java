import java.io.*;
import java.util.*;

public class Main {
    // tok[i] is the token on slip i, nxt[i] the slip after it (0 = none); tokens never go down.
    // Unlink every slip whose token equals the slip kept just before it; return how many were unlinked.
    static int removeDuplicates(int[] tok, int[] nxt, int head) {
        // TODO: your code here
        return 0;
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
