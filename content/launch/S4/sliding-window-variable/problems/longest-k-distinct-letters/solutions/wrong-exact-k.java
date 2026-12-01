import java.io.*;
import java.util.*;

// Mistake: reads "at most k" as "exactly k" and records a length only when the window has
// exactly k different letters. If the whole string has fewer than k letters, it prints 0.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        int[] count = new int[26];
        int distinct = 0, left = 0, best = 0;
        for (int right = 0; right < n; right++) {
            int c = s.charAt(right) - 'a';
            if (count[c] == 0) distinct++;
            count[c]++;
            while (distinct > k) {
                int d = s.charAt(left) - 'a';
                count[d]--;
                if (count[d] == 0) distinct--;
                left++;
            }
            if (distinct == k) best = Math.max(best, right - left + 1);
        }
        System.out.println(best);
    }
}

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
