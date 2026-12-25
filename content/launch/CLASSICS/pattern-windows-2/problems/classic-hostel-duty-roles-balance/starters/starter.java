import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(int[] out, int limit) {
        return out['B'] <= limit && out['P'] <= limit && out['S'] <= limit && out['F'] <= limit;
    }

    // roster has letters B, P, S, F. Return the length of the shortest block.
    static int shortestRewrite(String roster) {
        // TODO: your code here
        return 0;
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
