import java.io.*;
import java.util.*;

public class Main {
    static int reach(List<Integer>[] near, int x) {
        boolean[] seen = new boolean[near.length];
        seen[x] = true;
        int[] todo = new int[near.length];
        int size = 1;
        todo[0] = x;
        for (int k = 0; k < size; k++)
            for (int b : near[todo[k]])
                if (!seen[b]) {
                    seen[b] = true;
                    todo[size++] = b;  // viz: reach
                }
        return size - 1;
    }

    @SuppressWarnings("unchecked")
    static int[] turnRange(int n, int[][] rules, int x) {
        // TODO: your code here
        return new int[] {-1, -1};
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
