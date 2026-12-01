import java.io.*;
import java.util.*;

public class Main {
    // Return 'D' or 'L': the colour of the tile in row r, column c of the level-k pattern.
    // r and c can be up to 2^60, so they are long.
    static char tileColour(int k, long r, long c) {
        // TODO: your code here
        return '?';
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
