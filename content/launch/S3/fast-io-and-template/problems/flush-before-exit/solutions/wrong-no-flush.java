import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: the answers go into the PrintWriter's buffer, and main ends without out.flush()
    // or out.close(). The JVM does not flush a PrintWriter on exit, so the buffer is thrown away.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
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
                out.println(total);
            } else {
                out.println(best + " " + bestDay);
            }
        }
    }
}
