import java.io.*;
import java.util.*;

public class Main {
    // Give a group (1..k) to the box order[p], then to the boxes after it.
    // sums[j] is the weight already in group j. Return true when every box has a group.
    static boolean place(int p, Integer[] order, int[] w, int k, int target, int[] sums, int[] group) {
        // TODO: your code here
        return false;
    }

    // Return the group of every box (1..k), or null when no split exists.
    static int[] splitGroups(int[] w, int k) {
        // TODO: your code here
        return null;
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
