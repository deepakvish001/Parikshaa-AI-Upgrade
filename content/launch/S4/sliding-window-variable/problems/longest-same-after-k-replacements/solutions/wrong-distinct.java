import java.io.*;
import java.util.*;

// Mistake: thinks "k repaints" means "k colours can be painted over", so it keeps a window with
// at most k + 1 different colours. But repaints count beads, not colours: AABBB with k = 1 has
// 2 colours, yet it needs 2 repaints to become one colour.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        int[] count = new int[26];
        int distinct = 0, left = 0, best = 0;
        for (int right = 0; right < n; right++) {
            int c = s.charAt(right) - 'A';
            if (count[c]++ == 0) distinct++;
            while (distinct > k + 1) {
                int d = s.charAt(left) - 'A';
                if (--count[d] == 0) distinct--;
                left++;
            }
            best = Math.max(best, right - left + 1);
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
