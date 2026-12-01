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
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            long n = Long.parseLong(next());
            int a = Integer.parseInt(next()), b = Integer.parseInt(next());
            // Good numbers length by length; 10 * x + d passes 2^31 for 9-digit x, so long.
            long count = 0;
            ArrayList<Long> level = new ArrayList<>();
            level.add(0L);
            int[] ds = {a, b};
            while (!level.isEmpty()) {
                ArrayList<Long> nxt = new ArrayList<>();
                for (long x : level) {
                    for (int d : ds) {
                        long y = 10 * x + d;
                        if (y <= n) {
                            count++;                                           // viz: found
                            nxt.add(y);
                        }
                    }
                }
                level = nxt;
            }
            out.append(count).append('\n');                                    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
