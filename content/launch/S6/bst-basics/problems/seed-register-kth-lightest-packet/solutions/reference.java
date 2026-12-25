import java.io.*;
import java.util.*;

public class Main {
    static int kthWeight(int n, int[] val, int[] left, int[] right, int k) {
        int[] stack = new int[n];
        int top = 0, node = 1;
        while (true) {
            while (node != 0) {
                stack[top++] = node;
                node = left[node];
            }
            node = stack[--top];
            k--;  // viz: take
            if (k == 0) return val[node];
            node = right[node];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        int k = in.nextInt();
        System.out.println(kthWeight(n, val, left, right, k));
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
