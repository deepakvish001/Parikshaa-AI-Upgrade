import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        // long, not int: the total reaches 8 * 10^13.
        long total = 0, low = Long.MAX_VALUE;
        for (int i = 1; i <= n; i++) {
            long x = Long.parseLong(next());
            if (x < low) low = x;
            total += x;                                                        // viz: scan
        }
        long days = total - (long) n * low;
        long fin = low + days;
        StringBuilder out = new StringBuilder();
        out.append(days).append(' ').append(fin).append('\n');                 // viz: answer
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
