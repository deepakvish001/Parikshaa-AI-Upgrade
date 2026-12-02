import java.io.*;
import java.util.*;

// Mistake: forgets the repaint move and checks only that t is a reordering of s (the same count
// for every letter). "aab" can become "abb" by repainting a and b, but this prints NO.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String s = in.next(), t = in.next();
            int[] cs = new int[26], ct = new int[26];
            for (int i = 0; i < s.length(); i++) cs[s.charAt(i) - 'a']++;
            for (int i = 0; i < t.length(); i++) ct[t.charAt(i) - 'a']++;
            out.append(Arrays.equals(cs, ct) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
