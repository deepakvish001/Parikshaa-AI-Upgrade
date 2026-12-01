import java.io.*;
import java.util.*;

public class Main {
    // Bug: when crate B runs out, carries only as many dabbas as the command still needs.
    // But the dabbas needed are at the BOTTOM of crate A: to reach them, every dabba above them
    // must be carried too. Carrying only the needed ones is impossible with a crate.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        long a = 0, b = 0, gone = 0, moves = 0, best = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String op = in.next();
            long before = moves;
            if (op.equals("+")) {
                a += in.nextLong();
            } else if (op.equals("-")) {
                long k = in.nextLong();
                gone += k;
                if (b < k) {
                    long need = k - b;
                    b = 0;
                    a -= need;
                    moves += need;
                } else {
                    b -= k;
                }
            } else {
                if (a + b == 0) out.append("EMPTY\n");
                else {
                    if (b == 0) {
                        a -= 1;
                        b += 1;
                        moves += 1;
                    }
                    out.append(gone + 1).append('\n');
                }
            }
            best = Math.max(best, moves - before);
        }
        out.append(moves).append(' ').append(best).append('\n');
        System.out.print(out);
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
