import java.io.*;
import java.util.*;

public class Main {
    @SuppressWarnings("finally")
    static int visit(int[] box, int t, int c, int f, int a, int b, StringBuilder log) {
        try {
            log.append('T');
            box[0] += a;
            if (t == 1) return box[0];
            if (t == 2) throw new IllegalStateException();
        } catch (IllegalStateException e) {
            log.append('C');
            box[0] *= 2;
            if (c == 1) return box[0];
            if (c == 2) {
                log.append('F');
                box[0] += b;
                throw e;
            }
        } finally {
            if (!(t == 2 && c == 2)) {
                log.append('F');
                box[0] += b;
                if (f == 1) return box[0];
            }
        }
        log.append('A');
        box[0] += 1;
        return box[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int[] box = {in.nextInt()};
            int t = in.nextInt();
            int c = in.nextInt();
            int f = in.nextInt();
            int a = in.nextInt();
            int b = in.nextInt();
            StringBuilder log = new StringBuilder();
            String shown;
            try {
                shown = String.valueOf(visit(box, t, c, f, a, b, log));
            } catch (IllegalStateException e) {
                shown = "error";
            }
            out.append(shown).append(' ').append(box[0]).append(' ').append(log).append('\n');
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
