import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] order, up, size, tin, depth, head, tree, mark, length;
    static int[][] places;

    // An event is {type, v, c} (c is 0 for type 2). Return the counts of the type 2 events.
    static List<Integer> localHerbs(int count, int[] parent, int[] start, int[][] events) {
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
