import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the student behind student i (0 = none); slot n + 1 is spare and you may use it as a dummy
    // node in front of the head. Swap each pair (1st and 2nd, 3rd and 4th, ...) by relinking and
    // return the new head. A last student without a partner stays where he is.
    static int swapPairs(int[] nxt, int n, int head) {
        // TODO: your code here
        return head;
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
