import java.io.*;
import java.util.*;

public class Main {
    // Move plates 1..n from shelf src to shelf dst, using shelf via as the helper.
    // Add each move to moves as a line "plate x: A -> C", and return how many moves you made.
    static int movePlates(int n, char src, char dst, char via, StringBuilder moves) {
        // TODO: your code here
        return 0;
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
