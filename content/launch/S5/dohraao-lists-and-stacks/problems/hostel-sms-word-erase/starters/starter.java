import java.io.*;
import java.util.*;

public class Main {
    // Return the message after all the keys: a letter or _ is typed at the end, < deletes the last
    // character, ^ deletes the spaces at the end and then the last word. The whole call must be
    // O(keys.length()).
    static String typeMessage(String keys) {
        // TODO: your code here
        return "";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print (EMPTY for an empty message)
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
