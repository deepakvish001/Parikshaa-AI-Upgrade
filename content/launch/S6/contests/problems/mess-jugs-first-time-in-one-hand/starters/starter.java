import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the habit of student i (index 0 is unused). Return {second, student}, or {-1, -1} for never.
    static int[][] firstMeeting(int[] nxt, int[][] questions) {
        // TODO: your code here
        return new int[0][];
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
