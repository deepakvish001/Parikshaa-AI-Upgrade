import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static long next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return Long.parseLong(st.nextToken());
    }

    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = (int) next();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = next(), y = next(), c = next();  // x + 2y reaches 3 * 10^9: long
            long half = c / 2;
            long bySpace = (x + 2 * y + c - 1) / c;
            long byBig = (y + half - 1) / half;                                // viz: bounds
            long boxes = Math.max(bySpace, byBig);
            out.append(boxes).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
