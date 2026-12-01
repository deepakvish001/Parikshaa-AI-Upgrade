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
        long m = Long.parseLong(next());
        StringBuilder out = new StringBuilder();
        long pos = 0;
        for (int i = 1; i <= n; i++) {
            long k = Long.parseLong(next());
            // Reduce k first (k % m is in (-m, m)), so the sum stays tiny; then floorMod
            // returns a value in 0..m-1 even for a negative left side.
            pos = Math.floorMod(pos + k % m, m);
            out.append(pos).append('\n');                                      // viz: move
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
