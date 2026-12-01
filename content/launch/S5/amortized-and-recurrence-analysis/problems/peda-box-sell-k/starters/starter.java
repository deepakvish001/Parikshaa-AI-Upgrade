import java.io.*;
import java.util.*;

public class Main {
    // Suggested state: the pile as a stack on an array of size q, pile[0..top-1], and the total cost.
    static int[] pile;
    static int top = 0;
    static long cost = 0;

    // Put box w on top of the pile and add its cost.
    static void addBox(int w) {
        // TODO: your code here
    }

    // Sell up to k boxes from the top, add their cost, and return how many were sold.
    static long sellBoxes(long k) {
        // TODO: your code here
        return 0;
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
