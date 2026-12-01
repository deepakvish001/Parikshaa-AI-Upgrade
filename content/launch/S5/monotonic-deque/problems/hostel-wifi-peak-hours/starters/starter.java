import java.io.*;
import java.util.*;

public class Main {
    // Return, for every window of k hours in a row, from left to right, the 0-based index of its peak hour
    // (the highest usage, the earliest hour on ties).
    // Suggested: an int[] deque with head and tail, holding indices whose usage never rises from front to back.
    static int[] windowPeaks(int[] u, int k) {
        // TODO: your code here
        return new int[0];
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
