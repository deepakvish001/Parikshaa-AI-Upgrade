import java.io.*;
import java.util.*;

public class Main {
    static int[] boss;
    static int[] level;  // 0 means "not known yet"

    // Return the level of employee i (a top boss is level 1) and store it in level[i].
    // A chain can be 100000 people long: run deep recursion in a thread with a big stack.
    static int levelOf(int i) {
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
