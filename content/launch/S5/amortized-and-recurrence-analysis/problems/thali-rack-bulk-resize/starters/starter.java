import java.io.*;
import java.util.*;

public class Main {
    // Suggested state: the slots of the rack, the thalis on it, and the thalis moved so far.
    // All three can pass 2^31, so they are long.
    static long cap = 1, size = 0, copies = 0;

    // k thalis arrive one by one. Do not loop k times: k can be 10^9.
    static void addThalis(long k) {
        // TODO: your code here
    }

    // k thalis leave one by one (k is at most the thalis on the rack). Do not loop k times.
    static void removeThalis(long k) {
        // TODO: your code here
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
