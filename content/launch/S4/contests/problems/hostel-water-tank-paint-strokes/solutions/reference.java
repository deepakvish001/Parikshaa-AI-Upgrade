import java.io.*;
import java.util.*;

public class Main {
    // h[i] is the number of coats panel i needs. Return the fewest strokes.
    static long minStrokes(int n, int[] h) {
        long rises = 0, top = 0;
        for (int i = 0; i < n; i++) {
            rises += Math.max(0, h[i] - h[(i + n - 1) % n]);
            top = Math.max(top, h[i]);  // viz: panel
        }
        return Math.max(rises, top);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(minStrokes(n, h));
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
