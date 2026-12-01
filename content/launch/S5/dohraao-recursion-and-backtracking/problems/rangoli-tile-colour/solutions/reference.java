import java.io.*;
import java.util.*;

public class Main {
    static char tileColour(int k, long r, long c) {
        // Base case: the level-0 pattern is one dark tile.
        if (k == 0) {
            char res = 'D';  // viz: base
            return res;
        }
        // The pattern of level k is four copies of level k - 1, each half wide.
        // 1L: the shift must happen in 64 bits, because k - 1 can be up to 59.
        long half = 1L << (k - 1);
        boolean flip = r > half && c > half;
        // Move (r, c) into its copy: subtract half from a row or column in the second half.
        long nr = r > half ? r - half : r;
        long nc = c > half ? c - half : c;
        // Leap of faith: tileColour(k - 1, ...) is right for the smaller pattern.
        char inner = tileColour(k - 1, nr, nc);
        char res;
        if (flip) {
            // Bottom-right copy: every colour is swapped.
            res = inner == 'D' ? 'L' : 'D';  // viz: flipped
        } else {
            res = inner;  // viz: same
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int k = in.nextInt();
            long r = in.nextLong();
            long c = in.nextLong();
            out.append(tileColour(k, r, c)).append('\n');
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
