import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];   // 0-based: stone i is a[i], the shore stone is n - 1
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        if (n == 1) {
            System.out.println(0);
            return;
        }
        long jumps = 0;   // jumps made so far
        long end = 0;     // the farthest stone the current number of jumps can reach
        long far = 0;     // the farthest stone 1 more jump can reach, from any stone seen so far
        for (int i = 0; i < n - 1; i++) {
            far = Math.max(far, i + a[i]);   // viz: reach
            if (i == end) {
                if (far <= i) {
                    System.out.println(-1);   // no stone in this layer gets past stone i
                    return;
                }
                jumps++;
                end = far;   // viz: jump
                if (end >= n - 1) break;
            }
        }
        System.out.println(jumps);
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
