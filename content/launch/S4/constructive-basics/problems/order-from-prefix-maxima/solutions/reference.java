import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < t; c++) {
            int n = in.nextInt();
            int[] q = new int[n];
            for (int i = 0; i < n; i++) q[i] = in.nextInt();
            boolean bad = false;
            for (int i = 1; i < n; i++) {
                if (q[i] < q[i - 1]) {  // the biggest ticket so far can never go down
                    out.append("-1\n");   // viz: drop
                    bad = true;
                    break;
                }
            }
            if (bad) continue;
            boolean[] isRec = new boolean[n + 2];   // isRec[v]: v is a new biggest ticket somewhere
            isRec[q[0]] = true;
            for (int i = 1; i < n; i++)
                if (q[i] > q[i - 1]) isRec[q[i]] = true;
            int[] p = new int[n];
            int v = 1;   // the smallest ticket that is not a record and not used yet
            boolean stuck = false;
            for (int i = 0; i < n; i++) {
                if (i == 0 || q[i] > q[i - 1]) {
                    p[i] = q[i];   // a jump on the board: this ticket is forced  // viz: record
                    continue;
                }
                while (v <= n && isRec[v]) v++;
                if (v >= q[i]) {  // no free ticket is smaller than the board
                    out.append("-1\n");   // viz: stuck
                    stuck = true;
                    break;
                }
                p[i] = v;   // viz: fill
                v++;
            }
            if (stuck) continue;
            for (int i = 0; i < n; i++) {
                if (i > 0) out.append(' ');
                out.append(p[i]);
            }
            out.append('\n');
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
