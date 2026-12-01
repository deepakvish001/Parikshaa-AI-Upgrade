import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // The window s[left..right] holds at most 1 missed day ('0').
        // Striking out 1 day of the window leaves right - left practice days in a row.
        int best = 0, zeros = 0, left = 0;
        for (int right = 0; right < n; right++) {
            if (s.charAt(right) == '0') zeros++;
            while (zeros > 1) {
                if (s.charAt(left) == '0') {
                    zeros--;   // viz: drop
                }
                left++;
            }
            best = Math.max(best, right - left);   // viz: grow
        }
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
