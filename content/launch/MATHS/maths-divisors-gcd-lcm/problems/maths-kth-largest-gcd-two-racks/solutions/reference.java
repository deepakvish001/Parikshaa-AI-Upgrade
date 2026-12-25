import java.io.*;
import java.util.*;

public class Main {
    static int[] kthLargest(int[] a, int[] b, long[] ks) {
        int top = 1;
        for (int x : a) if (x > top) top = x;
        for (int y : b) if (y > top) top = y;
        int[] inA = new int[top + 1];
        int[] inB = new int[top + 1];
        for (int x : a) inA[x]++;
        for (int y : b) inB[y]++;
        long[] exact = new long[top + 1];
        long[] above = new long[top + 2];
        for (int d = top; d >= 1; d--) {
            long fromA = 0, fromB = 0, bigger = 0;
            for (int v = d; v <= top; v += d) {
                fromA += inA[v];
                fromB += inB[v];
                bigger += exact[v];
            }
            exact[d] = fromA * fromB - bigger;
            above[d] = above[d + 1] + exact[d];  // viz: count
        }
        int[] answers = new int[ks.length];
        for (int i = 0; i < ks.length; i++) {
            int low = 1, high = top;
            while (low < high) {
                int mid = (low + high + 1) / 2;
                if (above[mid] >= ks[i]) low = mid;
                else high = mid - 1;
            }
            answers[i] = low;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int q = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[m];
        long[] ks = new long[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < m; i++) b[i] = in.nextInt();
        for (int i = 0; i < q; i++) ks[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int v : kthLargest(a, b, ks)) out.append(v).append('\n');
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
