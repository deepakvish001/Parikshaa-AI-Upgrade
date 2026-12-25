import java.io.*;
import java.util.*;

public class Main {
    // Return the square of the j-th hole for every j in js.
    static long[] holePositions(int w, int k, int[] p, long[] js) {
        Arrays.sort(p);
        int m = p.length;
        long[] squares = new long[js.length];
        for (int i = 0; i < js.length; i++) {
            long piece = (js[i] - 1) / m;
            int at = (int) ((js[i] - 1) % m);
            if (piece % 2 == 0) {
                squares[i] = piece * w + p[at];  // viz: straight
            } else {
                squares[i] = piece * w + w + 1 - p[m - 1 - at];  // viz: mirror
            }
        }
        return squares;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt();
        int k = in.nextInt();
        int m = in.nextInt();
        int q = in.nextInt();
        int[] p = new int[m];
        for (int i = 0; i < m; i++) p[i] = in.nextInt();
        long[] js = new long[q];
        for (int i = 0; i < q; i++) js[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long v : holePositions(w, k, p, js)) out.append(v).append('\n');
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
