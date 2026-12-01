import java.io.*;
import java.util.*;

public class Main {
    // Lowers the number of colours for EVERY bead taken off, not only when the last bead of
    // that colour leaves, so repeated colours are subtracted more than once.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] beads = new int[q + 1];
        int[] knots = new int[q + 1];
        int[] cnt = new int[100001];
        int len = 0, top = 0, distinct = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String cmd = in.next();
            if (cmd.equals("+")) {
                int c = in.nextInt();
                beads[len++] = c;
                if (++cnt[c] == 1) distinct++;
            } else if (cmd.equals("S")) {
                knots[top++] = len;
            } else if (cmd.equals("B")) {
                if (top == 0) continue;
                int mark = knots[--top];
                while (len > mark) {
                    int c = beads[--len];
                    cnt[c]--;
                    distinct--;
                }
            } else {
                out.append(distinct).append('\n');
            }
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
