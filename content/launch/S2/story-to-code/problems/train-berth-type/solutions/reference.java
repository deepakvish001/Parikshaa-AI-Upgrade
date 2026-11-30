import java.io.*;
import java.util.*;

public class Main {
    // One block of 8 berths, box 0 to box 7. PARTNER[p] is the box that faces box p.
    static final String[] TYPES = {"LB", "MB", "UB", "LB", "MB", "UB", "SL", "SU"};
    static final int[] PARTNER = {3, 4, 5, 0, 1, 2, 7, 6};

    static String berthType(int b) {
        int pos = (b - 1) % 8;  // viz: pos
        return TYPES[pos];
    }

    static int facingBerth(int b) {
        int pos = (b - 1) % 8;
        int start = b - pos;                // viz: start
        int facing = start + PARTNER[pos];  // viz: facing
        return facing;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] berths = new int[q];
        for (int i = 0; i < q; i++) berths[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            out.append(berthType(berths[i])).append(' ').append(facingBerth(berths[i])).append('\n');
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
