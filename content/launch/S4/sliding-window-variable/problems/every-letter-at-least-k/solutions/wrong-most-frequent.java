import java.io.*;
import java.util.*;

public class Main {
    // Bug: runs the passes t = 1..26 correctly, but calls a window good when its most frequent
    // letter reaches k. The other letters in the window can still be below k.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        int best = 0;
        for (int t = 1; t <= 26; t++) {
            int[] cnt = new int[26];
            int uniq = 0, l = 0;
            for (int r = 0; r < n; r++) {
                int x = s.charAt(r) - 'a';
                if (++cnt[x] == 1) uniq++;
                while (uniq > t) {
                    int y = s.charAt(l) - 'a';
                    if (--cnt[y] == 0) uniq--;
                    l++;
                }
                int most = 0;
                for (int c = 0; c < 26; c++) most = Math.max(most, cnt[c]);
                if (uniq == t && most >= k) best = Math.max(best, r - l + 1);
            }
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
}
