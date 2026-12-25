import java.io.*;
import java.util.*;

public class Main {
    static int n;

    // An event is {type, v, L} (L is 0 for types 2 and 3). Return the totals of the type 2 events.
    static List<Long> storeTotals(int count, int[] parent, long[] cap, long[][] events) {
        // TODO: your code here
        return new ArrayList<>();
    }

    // add helper methods here if you need them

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
