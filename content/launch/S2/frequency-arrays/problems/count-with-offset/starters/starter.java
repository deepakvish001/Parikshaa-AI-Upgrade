import java.io.*;
import java.util.*;

public class Main {
    static final int OFFSET = 1000;  // value x lives in box x + OFFSET

    // Return an array cnt with 2001 boxes, where cnt[x + OFFSET] is how many times x appears.
    static int[] countWithOffset(int[] a) {
        int[] cnt = new int[2 * OFFSET + 1];
        // TODO: your code here
        return cnt;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] cnt = countWithOffset(a);
        StringBuilder out = new StringBuilder();
        // Box b holds the value b - OFFSET.
        for (int b = 0; b < cnt.length; b++) {
            if (cnt[b] > 0) {
                int value = b - OFFSET;
                out.append(value).append(' ').append(cnt[b]).append('\n');
            }
        }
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
