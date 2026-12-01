import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String s = in.next();
        int[] a = new int[n];
        boolean[] seen = new boolean[26];
        int letters = 0;   // how many different letters the whole string has
        for (int i = 0; i < n; i++) {
            a[i] = s.charAt(i) - 'a';
            if (!seen[a[i]]) { seen[a[i]] = true; letters++; }
        }
        int best = 0;
        // Pass t: for each r, the longest window ending at r with at most t different letters.
        // A window with exactly t letters, all t of them at least k times, is a good piece.
        for (int t = 1; t <= letters; t++) {
            int[] cnt = new int[26];   // viz: pass
            int uniq = 0;   // letters with count >= 1 in the window
            int good = 0;   // letters with count >= k in the window
            int l = 0;
            for (int r = 0; r < n; r++) {
                int x = a[r];
                cnt[x]++;
                if (cnt[x] == 1) uniq++;
                if (cnt[x] == k) good++;
                while (uniq > t) {   // too many different letters: shrink from the left
                    int y = a[l];
                    if (cnt[y] == k) good--;
                    cnt[y]--;
                    if (cnt[y] == 0) uniq--;
                    l++;
                }
                if (uniq == t && good == t && r - l + 1 > best) {
                    best = r - l + 1;   // viz: record
                }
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
}
