import java.io.*;
import java.util.*;

public class Main {
    static final long CAP = 2000000000000000000L;  // store any length >= CAP as CAP; every p is at most 10^18

    // Return the p-th character (from 1) of the decoded pattern of s, or '-' if it is shorter than p.
    // Do not build the decoded string, and do not use recursion: use a stack.
    static char kthChar(String s, long p) {
        // TODO: your code here
        return '-';
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads tokens fast. You only call in.nextInt() / in.nextLong() / in.next().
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
