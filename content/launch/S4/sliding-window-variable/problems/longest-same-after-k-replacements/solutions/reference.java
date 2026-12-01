import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        // count[c] = beads of colour c in the window s[left..right].
        // top = the largest count seen in any window so far; it never goes down.
        int[] count = new int[26];
        int top = 0, left = 0, best = 0;
        for (int right = 0; right < n; right++) {
            int c = s.charAt(right) - 'A';
            count[c]++;
            top = Math.max(top, count[c]);
            // Repaints needed = length - top. Too many: drop the leftmost bead.
            while ((right - left + 1) - top > k) {
                count[s.charAt(left) - 'A']--;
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
