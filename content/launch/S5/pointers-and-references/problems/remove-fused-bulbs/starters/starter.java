import java.io.*;
import java.util.*;

public class Main {
    // col[i] is the colour of bulb i, nxt[i] the bulb after it (0 = none).
    // Unlink every bulb whose colour is v and return the first bulb that is left (0 if none is left).
    static int removeAll(int[] col, int[] nxt, int head, int v) {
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
