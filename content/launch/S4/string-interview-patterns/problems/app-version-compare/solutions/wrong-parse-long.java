import java.io.*;
import java.util.*;

// Turns every part into a long with Long.parseLong. A part can have up to 30 digits, far past the
// largest long (about 9.2 * 10^18), and then parseLong throws NumberFormatException.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] pa = in.next().split("\\."), pb = in.next().split("\\.");
            int n = Math.max(pa.length, pb.length);
            char verdict = '=';
            for (int k = 0; k < n; k++) {
                long x = k < pa.length ? Long.parseLong(pa[k]) : 0;
                long y = k < pb.length ? Long.parseLong(pb[k]) : 0;
                if (x != y) {
                    verdict = x < y ? '<' : '>';
                    break;
                }
            }
            out.append(verdict).append('\n');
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
