import java.io.*;
import java.util.*;

public class Main {
    // The position in the current line; parseBag moves it forward.
    static int pos;

    // Read the bag that starts at s.charAt(pos) (an opening bracket) at the given depth and return the
    // total pay of this bag and everything inside it. Move pos to the index just after its closing bracket.
    // The pay can pass 2^31, so it is long.
    static long parseBag(String s, int depth) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers and words fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
