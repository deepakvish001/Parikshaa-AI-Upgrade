import java.io.*;
import java.util.*;

public class Main {
    // Bug: the skip counters are declared once, before the loop over the pairs, and never reset.
    // When a log presses '#' more times than it has letters, the extra skips carry over and
    // delete letters of the NEXT pair.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        int skipA = 0, skipB = 0;
        while (t-- > 0) {
            String a = in.next(), b = in.next();
            int i = a.length() - 1, j = b.length() - 1;
            boolean equal = true;
            while (true) {
                while (i >= 0) {
                    if (a.charAt(i) == '#') skipA++;
                    else if (skipA > 0) skipA--;
                    else break;
                    i--;
                }
                while (j >= 0) {
                    if (b.charAt(j) == '#') skipB++;
                    else if (skipB > 0) skipB--;
                    else break;
                    j--;
                }
                if (i < 0 || j < 0) {
                    equal = (i < 0 && j < 0);
                    break;
                }
                if (a.charAt(i) != b.charAt(j)) {
                    equal = false;
                    break;
                }
                i--;
                j--;
            }
            out.append(equal ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
