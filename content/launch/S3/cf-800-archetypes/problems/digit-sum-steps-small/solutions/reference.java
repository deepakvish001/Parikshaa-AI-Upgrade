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
        for (int i = 0; i < t; i++) {
            int s = Integer.parseInt(next());
            if (s > 45) {  // 9 + 8 + ... + 1 = 45 is the most that different digits can give
                out.append("-1\n");
                continue;
            }
            // Greedy: the biggest unused digit while it fits, then the remainder.
            StringBuilder digits = new StringBuilder();
            int rem = s, d = 9;
            while (rem > 0) {
                int take = Math.min(d, rem);
                digits.append((char) ('0' + take));                            // viz: take
                rem -= take;
                d--;
            }
            out.append(digits.reverse()).append('\n');                         // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
