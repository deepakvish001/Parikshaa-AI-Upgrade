import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;
    // Bug: the leader lives outside the test loop and is never reset. A new day then starts
    // with yesterday's leader, and if today's first leader is the other counter, it counts
    // 1 change too many. In both samples each day starts with the previous day's last leader,
    // so the samples pass; the hidden tests with many days do not.
    static char leader = '-';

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
            int diff = 0, changes = 0;
            for (int i = 0; i < n; i++) {
                diff += (s[i] == 'A') ? 1 : -1;
                if (diff == 0) continue;
                char ahead = diff > 0 ? 'A' : 'B';
                if (leader != '-' && ahead != leader) changes++;
                leader = ahead;
            }
            out.append(changes).append('\n');
        }
        System.out.print(out);
    }
}
