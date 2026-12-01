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
            int n = Integer.parseInt(next());
            char[] s = next().toCharArray();
            // diff = tickets of A minus tickets of B; a tie keeps the old leader.
            int diff = 0, changes = 0;
            char leader = '-';
            for (int i = 0; i < n; i++) {
                diff += (s[i] == 'A') ? 1 : -1;
                if (diff == 0) continue;
                char ahead = diff > 0 ? 'A' : 'B';
                if (leader != '-' && ahead != leader) changes++;
                leader = ahead;                                                // viz: lead
            }
            out.append(changes).append('\n');                                  // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
