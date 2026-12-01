import java.io.*;
import java.util.*;

public class Main {
    // Suggested state: dabbas in crate A, dabbas in crate B, dabbas gone, and moves so far.
    // They can pass 2^31, so they are long.
    static long a = 0, b = 0, gone = 0, moves = 0;

    // k new dabbas go on top of crate A.
    static void addDabbas(long k) {
        // TODO: your code here
    }

    // The k oldest dabbas leave, one by one. Do not loop k times: k can be 10^9.
    static void removeDabbas(long k) {
        // TODO: your code here
    }

    // Return the number of the oldest dabba (carrying first if crate B is empty), or -1 if none.
    static long peekOldest() {
        // TODO: your code here
        return -1;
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
