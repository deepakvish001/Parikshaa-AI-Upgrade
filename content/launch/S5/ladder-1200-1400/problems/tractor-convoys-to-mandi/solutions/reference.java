import java.io.*;
import java.util.*;

public class Main {
    static int[] convoys(long D, long[][] tractors) {
        // Go from the back of the road to the front.
        Arrays.sort(tractors, (a, b) -> Long.compare(a[0], b[0]));
        int n = tractors.length;
        // The stack as three arrays: dist and speed of each convoy's leader, and its size.
        // The leader's time dist / speed strictly falls from the bottom to the top.
        long[] sd = new long[n], sv = new long[n];
        int[] sz = new int[n];
        int top = 0;
        for (long[] t : tractors) {
            long p = t[0], v = t[1];
            long d = D - p;
            int size = 1;
            // db / vb <= d / v  <=>  db * v <= d * vb; the products stay below 10^18.
            while (top > 0 && sd[top - 1] * v <= d * sv[top - 1]) {
                size += sz[top - 1];
                top--;  // viz: merge
            }
            sd[top] = d;
            sv[top] = v;
            sz[top] = size;
            top++;  // viz: push
        }
        int[] sizes = new int[top];
        for (int i = 0; i < top; i++) sizes[i] = sz[top - 1 - i];
        return sizes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long D = in.nextLong();
        long[][] tractors = new long[n][2];
        for (int i = 0; i < n; i++) {
            tractors[i][0] = in.nextLong();
            tractors[i][1] = in.nextLong();
        }
        int[] sizes = convoys(D, tractors);
        StringBuilder out = new StringBuilder();
        out.append(sizes.length).append('\n');
        for (int i = 0; i < sizes.length; i++) {
            if (i > 0) out.append(' ');
            out.append(sizes[i]);
        }
        out.append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
