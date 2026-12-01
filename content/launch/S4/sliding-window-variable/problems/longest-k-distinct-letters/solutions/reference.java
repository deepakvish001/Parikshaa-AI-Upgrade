import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        // count[c] = how many times letter c is in the window s[left..right];
        // distinct = how many letters have count > 0.
        int[] count = new int[26];
        int distinct = 0, left = 0, best = 0;
        for (int right = 0; right < n; right++) {
            int c = s.charAt(right) - 'a';
            if (count[c] == 0) distinct++;
            count[c]++;
            // Too many different letters: drop letters from the left until at most k remain.
            while (distinct > k) {
                int d = s.charAt(left) - 'a';
                count[d]--;
                if (count[d] == 0) distinct--;  // the last copy of that letter left the window
                left++;  // viz: shrink
            }
            if (right - left + 1 > best) {
                best = right - left + 1;  // viz: better
            }
        }
        System.out.println(best);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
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
