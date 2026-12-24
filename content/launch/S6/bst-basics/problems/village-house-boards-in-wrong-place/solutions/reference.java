import java.io.*;
import java.util.*;

public class Main {
    static int wrongBoards(int n, int[] val, int[] left, int[] right) {
        int total = 0, top = 0;
        int[] node = new int[n + 1], lo = new int[n + 1], hi = new int[n + 1];
        node[0] = 1;
        lo[0] = 0;
        hi[0] = 1000000001;
        top = 1;
        while (top > 0) {
            top--;
            int u = node[top], low = lo[top], high = hi[top];
            if (val[u] <= low || val[u] >= high) {  // viz: check
                total++;
            }
            if (left[u] != 0) {
                node[top] = left[u];
                lo[top] = low;
                hi[top++] = Math.min(high, val[u]);
            }
            if (right[u] != 0) {
                node[top] = right[u];
                lo[top] = Math.max(low, val[u]);
                hi[top++] = high;
            }
        }
        return total;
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
        System.out.println(wrongBoards(n, val, left, right));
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
