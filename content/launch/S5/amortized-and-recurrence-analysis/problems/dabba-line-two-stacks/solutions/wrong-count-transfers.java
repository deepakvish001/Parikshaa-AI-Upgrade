import java.io.*;
import java.util.*;

public class Main {
    static int[] inp, out;
    static int inTop = 0, outTop = 0;
    static long moves = 0;

    // Bug: adds 1 for each time crate A is emptied into crate B, not 1 for each dabba moved.
    static int popDabba() {
        if (outTop == 0 && inTop > 0) {
            while (inTop > 0) out[outTop++] = inp[--inTop];
            moves++;
        }
        if (outTop == 0) return -1;
        return out[--outTop];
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
                inp[inTop++] = in.nextInt();
            } else {
                int x = popDabba();
                res.append(x == -1 ? "EMPTY" : String.valueOf(x)).append('\n');
            }
        }
        res.append(moves).append('\n');
        System.out.print(res);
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
}
