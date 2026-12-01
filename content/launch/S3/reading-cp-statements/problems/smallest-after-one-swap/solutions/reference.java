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
        while (t-- > 0) {
            int n = Integer.parseInt(next());
            char[] s = next().toCharArray();
            char[] goal = s.clone();
            Arrays.sort(goal); // the smallest string any number of swaps could make
            int i = 0;
            while (i < n && s[i] == goal[i]) {
                i++;                                                           // viz: match
            }
            if (i < n) {
                int j = n - 1; // the LAST copy of goal[i]
                while (s[j] != goal[i]) j--;
                char c = s[i]; s[i] = s[j]; s[j] = c;                          // viz: swap
            }
            out.append(s).append('\n');                                        // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
