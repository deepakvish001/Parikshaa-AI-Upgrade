import java.io.*;
import java.util.*;

// Mistake: "if Integer.parseInt accepts it, it is valid". parseInt does reject letters and
// overflow, but it happily accepts "-0", "+0" and leading zeros like "007", which are not
// written plainly.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        In st = new In(br);
        int t = Integer.parseInt(st.next());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String tok = st.next();
            boolean ok;
            try {
                Integer.parseInt(tok);
                ok = true;
            } catch (NumberFormatException e) {
                ok = false;
            }
            out.append(ok ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br;
    private StringTokenizer st;

    In(BufferedReader br) { this.br = br; }

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }
}
