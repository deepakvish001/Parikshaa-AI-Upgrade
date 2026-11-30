import java.io.*;
import java.util.*;

public class Main {
    // part numbers are placed in cur; the next number starts at pos.
    // Add every full code (four numbers, all digits used) to found.
    static void place(int part, int pos, String s, Deque<String> cur, List<String> found) {
        // TODO: your code here
    }

    // Return every code of s in order (shorter numbers first, from the left).
    static List<String> findCodes(String s) {
        // TODO: your code here
        return new ArrayList<>();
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
