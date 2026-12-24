import java.io.*;
import java.util.*;

public class Main {
    static TreeMap<Integer, Integer> owner = new TreeMap<>();

    static void cut(int x, int n) {
        if (x <= n && !owner.containsKey(x)) owner.put(x, owner.lowerEntry(x).getValue());
    }

    // orders[i] is {l, r, g}. Return {pieces, kilometres of g} after each.
    static int[][] guardPath(int n, int[][] orders) {
        // TODO: your code here
        return new int[orders.length][2];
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
