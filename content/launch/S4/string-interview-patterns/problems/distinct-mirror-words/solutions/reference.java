import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // seen: every different mirror word found so far. It stays "closed": if a word of length 3 or more
        // is in seen, the word without its first and last letter is in seen too.
        HashSet<String> seen = new HashSet<>(4 * n + 4);
        for (int c = 0; c < 2 * n - 1; c++) {
            // centre c: a letter (c even) or the gap between 2 letters (c odd)
            int l = c / 2;
            int r = l + c % 2;
            while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
                l--;
                r++;
            }
            l++;
            r--;
            // s[l..r] is the longest mirror word at this centre (none when l > r).
            // Walk inwards; once a word is already in seen, all the shorter ones inside it are too.
            while (l <= r) {
                String p = s.substring(l, r + 1);
                if (seen.contains(p)) {
                    break;   // viz: old
                }
                seen.add(p);   // viz: new
                l++;
                r--;
            }
        }
        System.out.println(seen.size());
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
