import java.io.*;
import java.util.*;

public class Main {
    // Nodes 1..n, root 1, 0 means no child. Exchange the two wrong numbers in val.
    static void repairTree(int n, int[] val, int[] left, int[] right) {
        int[] stack = new int[n + 1];
        int top = 0, x = 1, prev = 0, first = 0, second = 0;
        while (top > 0 || x != 0) {
            while (x != 0) {
                stack[top++] = x;
                x = left[x];
            }
            x = stack[--top];  // viz: visit
            if (prev != 0 && val[prev] > val[x]) {
                if (first == 0) first = prev;
                second = x;  // viz: drop
            }
            prev = x;
            x = right[x];
        }
        int t = val[first];
        val[first] = val[second];
        val[second] = t;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) { val[i] = in.nextInt(); left[i] = in.nextInt(); right[i] = in.nextInt(); }
        int[] before = val.clone();
        repairTree(n, val, left, right);
        int small = Integer.MAX_VALUE, big = 0;
        for (int i = 1; i <= n; i++)
            if (val[i] != before[i]) {
                small = Math.min(small, val[i]);
                big = Math.max(big, val[i]);
            }
        System.out.println(small + " " + big);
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
