import java.io.*;
import java.util.*;

public class Main {

    // times[i] = {x, y} of actor i + 1; bans holds {a, p, b, q}. Return the smallest spread, or -1.
    static int closestCallTimes(int n, int[][] times, int[][] bans) {
        // TODO: your code here
        return -1;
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
