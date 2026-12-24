import java.io.*;
import java.util.*;

public class Main {
    static boolean[] reach(int start, List<Integer>[] near) {
        boolean[] seen = new boolean[near.length];
        seen[start] = true;
        int[] todo = new int[near.length];
        todo[0] = start;
        int size = 1;
        for (int k = 0; k < size; k++)
            for (int b : near[todo[k]])
                if (!seen[b]) {
                    seen[b] = true;
                    todo[size++] = b;
                }
        return seen;
    }

    // Return null for no route, else the critical substations in order.
    @SuppressWarnings("unchecked")
    static List<Integer> mustPass(int n, int[][] lines) {
        // TODO: your code here
        return null;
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
