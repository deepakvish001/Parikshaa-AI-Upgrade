import java.io.*;
import java.util.*;

public class Main {
    static class ScreenTrail {
        private final int[] pages = new int[50005];
        private int at = 0, last = 0;

        ScreenTrail(int home) {
            pages[0] = home;
        }

        int visit(int page) {
            if (page != pages[at]) {
                pages[++at] = page;
                last = at;
            }
            return pages[at];  // viz: visit
        }

        int back(int steps) {
            at = Math.max(0, at - steps);
            return pages[at];  // viz: back
        }

        int forward(int steps) {
            at = (int) Math.min((long) last, (long) at + steps);
            return pages[at];  // viz: fwd
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        ScreenTrail trail = new ScreenTrail(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int x = in.nextInt();
            out.append(op.equals("V") ? trail.visit(x) : op.equals("B") ? trail.back(x) : trail.forward(x)).append('\n');
        }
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
