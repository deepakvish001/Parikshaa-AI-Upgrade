import java.io.*;
import java.util.*;

public class Main {
    static void solve(In in) throws IOException {
        // TODO: read n, then for each commuter k and the k stop codes. Print the number of
        // groups of commuters with the same set of stops, and the size of the largest group.
    }

    public static void main(String[] args) throws IOException {
        solve(new In());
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
