import java.io.*;
import java.util.*;

public class Main {
    // Coaches 1..n arrive in order. 'I' moves the next arriving coach into the siding (a stack);
    // 'O' moves the coach at the open end of the siding out to the departure line.
    // p is the order the coaches must leave in. Returns the moves, or "NO" if it is impossible.
    static String sidingMoves(int n, int[] p) {
        int[] st = new int[n];  // coaches in the siding; st[sz - 1] is at the open end
        int sz = 0;
        StringBuilder moves = new StringBuilder();
        int j = 0;  // p[j] is the next coach that must leave
        for (int i = 1; i <= n; i++) {
            st[sz++] = i;
            moves.append('I');  // viz: push
            while (sz > 0 && st[sz - 1] == p[j]) {
                sz--;
                moves.append('O');
                j++;  // viz: pop
            }
        }
        if (sz > 0) return "NO";  // viz: stuck
        return moves.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] p = new int[n];
            for (int i = 0; i < n; i++) p[i] = in.nextInt();
            out.append(sidingMoves(n, p)).append('\n');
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
