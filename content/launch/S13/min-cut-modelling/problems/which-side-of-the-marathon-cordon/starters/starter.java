import java.io.*;
import java.util.*;

public class Main {

    // each road is {u, v, c}; each question is {u, v}. Return the answers in order.
    static String[] cordonQuestions(int n, int[][] roads, int[][] questions) {
        String[] verdict = new String[questions.length];
        Arrays.fill(verdict, "NEVER");
        // TODO: your code here
        return verdict;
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
