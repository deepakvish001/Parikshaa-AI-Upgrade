import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String a = in.next(), b = in.next();   // Ravi's keys, Meena's keys
            int i = a.length() - 1, j = b.length() - 1;   // walk both logs from the back
            boolean equal = true;
            while (true) {
                // move i left to the last letter of a that survives: skipA counts '#' still to apply
                int skipA = 0;
                while (i >= 0) {
                    if (a.charAt(i) == '#') skipA++;
                    else if (skipA > 0) skipA--;
                    else break;
                    i--;
                }
                int skipB = 0;
                while (j >= 0) {
                    if (b.charAt(j) == '#') skipB++;
                    else if (skipB > 0) skipB--;
                    else break;
                    j--;
                }
                if (i < 0 || j < 0) {
                    equal = (i < 0 && j < 0);   // viz: end
                    break;
                }
                if (a.charAt(i) != b.charAt(j)) {
                    equal = false;   // viz: differ
                    break;
                }
                i--;   // viz: match
                j--;
            }
            out.append(equal ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
