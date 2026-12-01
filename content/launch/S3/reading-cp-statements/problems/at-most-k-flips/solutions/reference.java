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
            int n = Integer.parseInt(next()), k = Integer.parseInt(next());
            char[] s = next().toCharArray();
            // The window s[left..right] holds at most k zeros.
            int best = 0, zeros = 0, left = 0;
            for (int right = 0; right < n; right++) {
                if (s[right] == '0') zeros++;
                while (zeros > k) {
                    if (s[left] == '0') zeros--;
                    left++;
                }
                if (right - left + 1 > best) {
                    best = right - left + 1;                                   // viz: grow
                }
            }
            out.append(best).append('\n');                                     // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
