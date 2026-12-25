import java.io.*;
import java.util.*;

public class Main {
    static String build(String[] words, int start, int end, int letters, int width, boolean last) {
        // TODO: your code here
        return "";
    }

    // Return the lines of the poster, each exactly width characters, dots as spaces.
    static java.util.List<String> justify(String[] words, int width) {
        // TODO: your code here
        return new java.util.ArrayList<>();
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
