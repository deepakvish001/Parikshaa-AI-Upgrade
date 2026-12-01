import java.io.*;
import java.util.*;

public class Main {
    // The line of dabbas is a queue made of two crates (stacks) on arrays of size q.
    // inp: crate A, where new dabbas go on top. out: crate B, its top is the oldest dabba.
    static int[] inp, out;
    static int inTop = 0, outTop = 0;
    static long moves = 0;

    static void pushDabba(int x) {
        // A new dabba always goes on top of crate A.
        inp[inTop++] = x;  // viz: push
    }

    // Return the number of the oldest dabba and remove it, or -1 if there is no dabba.
    static int popDabba() {
        if (outTop == 0) {
            // Crate B is empty: move every dabba of crate A, top first. Now the oldest is on top of B.
            while (inTop > 0) {
                int x = inp[--inTop];
                out[outTop++] = x;
                moves++;  // viz: move
            }
        }
        if (outTop == 0) return -1;  // viz: empty
        int x = out[--outTop];
        return x;  // viz: pop
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        inp = new int[q];
        out = new int[q];
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String op = in.next();
            if (op.equals("+")) {
                pushDabba(in.nextInt());
            } else {
                int x = popDabba();
                res.append(x == -1 ? "EMPTY" : String.valueOf(x)).append('\n');
            }
        }
        res.append(moves).append('\n');
        System.out.print(res);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
