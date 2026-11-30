import java.io.*;
import java.util.*;

public class Main {
    // cur[0 .. pos - 1] holds the colours of stalls 0 .. pos - 1, already checked.
    // Try every allowed colour on stall pos, in the given order, and skip a colour that clashes.
    // When every stall is painted, add cur and a newline to lines.
    // Return how many colourings this call lists.
    static int paintFrom(int pos, String colours, String pattern, char[] cur, StringBuilder lines) {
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
