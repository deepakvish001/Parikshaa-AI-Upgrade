import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    // The next token, reading a new line whenever the current one is used up.
    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        // PrintWriter over a BufferedWriter: println only fills the buffer. Nothing reaches the
        // judge until flush(), so flush() is the last line of main.
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        int q = Integer.parseInt(next());
        long total = 0, best = 0;
        int day = 0, bestDay = 0;
        for (int i = 0; i < q; i++) {
            int kind = Integer.parseInt(next());
            if (kind == 1) {
                long x = Long.parseLong(next());
                day++;
                total += x;
                if (x > best) {
                    best = x;
                    bestDay = day;
                }
                out.println(total);                                            // viz: sale
            } else {
                out.println(best + " " + bestDay);                             // viz: best
            }
        }
        out.flush();
    }
}
