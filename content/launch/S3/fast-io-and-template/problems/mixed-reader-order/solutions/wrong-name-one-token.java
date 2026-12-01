import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    static StringTokenizer st;

    // The usual template reader: the next token, reading a new line when the current one is used up.
    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: the name is read with next() like the numbers. A token stops at the 1st space, so
    // "Shivaji House" becomes "Shivaji".
    public static void main(String[] args) throws IOException {
        int n = Integer.parseInt(next());
        long total = 0, best = 0;
        for (int i = 0; i < n; i++) {
            long p = Long.parseLong(next());
            total += p;
            best = Math.max(best, p);
        }
        String name = next();
        StringBuilder out = new StringBuilder();
        out.append(name).append('\n').append(total).append(' ').append(best).append('\n');
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
