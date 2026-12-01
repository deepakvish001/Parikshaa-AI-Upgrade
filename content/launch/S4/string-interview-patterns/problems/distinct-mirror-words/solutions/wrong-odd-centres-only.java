import java.io.*;
import java.util.*;

// Uses only the n letters as centres and forgets the n - 1 gaps between letters, so mirror words of
// even length (aa, abba, ...) are never found.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        HashSet<String> seen = new HashSet<>();
        for (int i = 0; i < n; i++) {
            int l = i, r = i;
            while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
                l--;
                r++;
            }
            l++;
            r--;
            while (l <= r) {
                if (!seen.add(s.substring(l, r + 1))) break;
                l++;
                r--;
            }
        }
        System.out.println(seen.size());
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
