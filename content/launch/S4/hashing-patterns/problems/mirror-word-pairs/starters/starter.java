import java.io.*;
import java.util.*;

public class Main {
    static void solve(In in) throws IOException {
        // TODO: read n and the n words (in.next() reads 1 word). Print the number of pairs
        // i < j where word j is word i read backwards.
    }

    public static void main(String[] args) throws IOException {
        solve(new In());
    }
}

// Reads tokens fast. You call in.next() for a word and in.nextInt() / in.nextLong() for numbers.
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
