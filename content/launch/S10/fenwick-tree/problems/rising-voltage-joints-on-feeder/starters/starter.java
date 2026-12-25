import java.io.*;
import java.util.*;

public class Main {
    static int[] v, tree, flag;

    static void refresh(int n, int j) {
        if (j < 1 || j >= n) return;
        int now = v[j + 1] > v[j] ? 1 : 0;
        int change = now - flag[j];
        flag[j] = now;
        for (; change != 0 && j <= n; j += j & -j) tree[j] += change;
    }

    static int upto(int j) {
        int s = 0;
        for (; j > 0; j -= j & -j) s += tree[j];
        return s;
    }

    // ops[k] is {1, i, x} or {2, l, r}. Return the answers of the type 2 messages.
    static List<Integer> risingJoints(int n, int[] volt, int[][] ops) {
        // TODO: your code here
        return new ArrayList<>();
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
