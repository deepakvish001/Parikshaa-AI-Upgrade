import java.io.*;
import java.util.*;

public class Main {
    // left[i] and right[i] are the children of record i, 0 for none. Return the new values at 1..n.
    static long[] greaterSum(int n, int[] key, int[] left, int[] right) {
        long[] value = new long[n + 1];
        int[] waiting = new int[n + 1];
        int top = 0;
        long total = 0;
        int node = 1;
        while (top > 0 || node != 0) {
            while (node != 0) {
                waiting[top++] = node;  // viz: wait
                node = right[node];
            }
            node = waiting[--top];
            total += key[node];
            value[node] = total;  // viz: give
            node = left[node];
        }
        return value;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] key = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) key[i] = in.nextInt();
        for (int i = 1; i <= n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        long[] value = greaterSum(n, key, left, right);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) out.append(value[i]).append(i < n ? " " : "\n");
        System.out.print(out);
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
