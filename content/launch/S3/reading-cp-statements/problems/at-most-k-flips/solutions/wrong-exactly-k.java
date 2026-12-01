import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: reads "at most k" as "exactly k" and only counts windows with exactly k zeros.
    // When the string has fewer than k zeros, no window qualifies and it prints 0: for
    // n = 4, k = 3, 1101 (sample 1) the answer is 4.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = Integer.parseInt(next()), k = Integer.parseInt(next());
            char[] s = next().toCharArray();
            int best = 0, zeros = 0, left = 0;
            for (int right = 0; right < n; right++) {
                if (s[right] == '0') zeros++;
                while (zeros > k) {
                    if (s[left] == '0') zeros--;
                    left++;
                }
                if (zeros == k) best = Math.max(best, right - left + 1);
            }
            out.append(best).append('\n');
        }
        System.out.print(out);
    }
}
