import java.io.*;
import java.util.*;

public class Main {
    static TreeSet<Integer> posts = new TreeSet<>();
    static TreeMap<Integer, Integer> count = new TreeMap<>();

    static void change(int size, int step) {
        if (count.merge(size, step, Integer::sum) == 0) count.remove(size);
    }

    // ops[i] and at[i] are one change. Return {longest, how many} after each change.
    static int[][] longestBlocks(int len, String[] ops, int[] at) {
        // TODO: your code here
        return new int[ops.length][2];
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
