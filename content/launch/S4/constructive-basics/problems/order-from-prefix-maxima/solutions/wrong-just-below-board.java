import java.io.*;
import java.util.*;

public class Main {
    // Bug: guesses that a hidden ticket is always the one just below the board, q[i] - 1, as in
    // some samples. If that ticket is already used (or is a later jump), it gives up with -1,
    // although another free ticket below the board would work.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < t; c++) {
            int n = in.nextInt();
            int[] q = new int[n];
            for (int i = 0; i < n; i++) q[i] = in.nextInt();
            boolean bad = false;
            for (int i = 1; i < n; i++)
                if (q[i] < q[i - 1]) bad = true;
            boolean[] isRec = new boolean[n + 2];
            boolean[] used = new boolean[n + 2];
            if (!bad) {
                isRec[q[0]] = true;
                for (int i = 1; i < n; i++)
                    if (q[i] > q[i - 1]) isRec[q[i]] = true;
            }
            int[] p = new int[n];
            for (int i = 0; i < n && !bad; i++) {
                if (i == 0 || q[i] > q[i - 1]) {
                    p[i] = q[i];
                } else {
                    int v = q[i] - 1;
                    if (v < 1 || used[v] || isRec[v]) { bad = true; break; }
                    p[i] = v;
                }
                used[p[i]] = true;
            }
            if (bad) { out.append("-1\n"); continue; }
            for (int i = 0; i < n; i++) {
                if (i > 0) out.append(' ');
                out.append(p[i]);
            }
            out.append('\n');
        }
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
}
