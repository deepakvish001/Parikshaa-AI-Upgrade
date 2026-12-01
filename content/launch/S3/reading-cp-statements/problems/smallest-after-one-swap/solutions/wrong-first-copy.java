import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: swaps with the FIRST copy of the wanted digit after position i. The bigger
    // digit then lands early: on 2121 it prints 1221 instead of 1122.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(next());
            char[] s = next().toCharArray();
            char[] goal = s.clone();
            Arrays.sort(goal);
            int i = 0;
            while (i < n && s[i] == goal[i]) i++;
            if (i < n) {
                int j = i + 1;
                while (s[j] != goal[i]) j++;
                char c = s[i]; s[i] = s[j]; s[j] = c;
            }
            out.append(s).append('\n');
        }
        System.out.print(out);
    }
}
