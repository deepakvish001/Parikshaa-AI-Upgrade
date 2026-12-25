import java.io.*;
import java.util.*;

public class Main {
    // Return one locker number for every lucky number in asks.
    static int[] freeLockers(int n, int[] val, int[] left, int[] right, int[] asks) {
        int[] a = new int[n], stack = new int[n], after = new int[n];
        int top = 0, node = 1, size = 0;
        while (top > 0 || node != 0) {
            while (node != 0) {
                stack[top++] = node;
                node = left[node];
            }
            node = stack[--top];
            a[size++] = val[node];
            node = right[node];
        }
        for (int i = n - 1; i >= 0; i--) {
            boolean joined = i + 1 < n && a[i + 1] == a[i] + 1;
            after[i] = joined ? after[i + 1] : a[i] + 1;  // viz: run
        }
        int[] out = new int[asks.length];
        for (int k = 0; k < asks.length; k++) {
            int i = Arrays.binarySearch(a, asks[k]);
            out[k] = i >= 0 ? after[i] : asks[k];
        }
        return out;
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
        int q = in.nextInt();
        int[] asks = new int[q];
        for (int i = 0; i < q; i++) asks[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : freeLockers(n, val, left, right, asks)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
