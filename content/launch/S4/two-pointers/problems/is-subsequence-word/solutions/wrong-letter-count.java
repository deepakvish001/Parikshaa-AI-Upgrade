import java.io.*;
import java.util.*;

// Mistake: checks only the letter counts, as for an anagram: YES if s has at least as many of
// every letter as p. It ignores the order, so "rain" is accepted from "kirana".
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next(), p = in.next();
            int[] cnt = new int[26];
            for (int i = 0; i < s.length(); i++) cnt[s.charAt(i) - 'a']++;
            boolean ok = true;
            for (int j = 0; j < p.length(); j++) {
                if (--cnt[p.charAt(j) - 'a'] < 0) ok = false;
            }
            out.append(ok ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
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
