import java.io.*;
import java.util.*;

public class Main {
    // ops[k] = {kind, a, b}: kind 'C' closes [a, b), 'O' opens [a, b), 'Q' asks which closed
    // stretch holds point a. Return one output line per operation:
    //   after C or O: "count total" (closed stretches, total closed length)
    //   after Q: "a b" for the closed stretch [a, b) that holds the point, or "-1"
    static List<String> closureRegister(int[][] ops) {
        // TODO: your code here
        List<String> out = new ArrayList<>();
        for (int k = 0; k < ops.length; k++) out.add("0 0");
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
