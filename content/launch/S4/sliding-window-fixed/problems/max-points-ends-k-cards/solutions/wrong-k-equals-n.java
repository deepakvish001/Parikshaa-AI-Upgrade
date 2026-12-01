import java.io.*;
import java.util.*;

// Mistake: uses an inclusive prefix sum pre[i] = p[0] + ... + p[i] (no pre of the empty start) and
// reads pre[s + m - 1] for the left-over block. When k = n the block is empty (m = 0), s + m - 1 = -1,
// and the program crashes with an index out of bounds.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] pre = new long[n];
        for (int i = 0; i < n; i++) pre[i] = (i > 0 ? pre[i - 1] : 0) + in.nextLong();
        int m = n - k;
        long low = Long.MAX_VALUE;
        for (int s = 0; s + m <= n; s++) {
            long block = pre[s + m - 1] - (s > 0 ? pre[s - 1] : 0);
            low = Math.min(low, block);
        }
        System.out.println(pre[n - 1] - low);
    }
}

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
