import java.io.*;
import java.util.*;

public class Main {
    // p[i] = minutes student i needs, s = minutes per turn. Students take turns in round robin, starting in order 0..n-1.
    // Return the minute when each student's washing is finished.
    static long[] finishTimes(long[] p, long s) {
        // TODO: your code here
        return new long[p.length];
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
