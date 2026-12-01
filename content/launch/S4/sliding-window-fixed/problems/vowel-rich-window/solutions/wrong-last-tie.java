import java.io.*;
import java.util.*;

// Mistake: replaces the best on ">=" instead of ">". On a tie the later piece wins, so it prints
// the last start with the most vowels, but the statement asks for the first one.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int k = in.nextInt();
        int n = s.length();
        int[] isv = new int[26];
        for (char c : "aeiou".toCharArray()) isv[c - 'a'] = 1;
        int cnt = 0;
        for (int i = 0; i < k; i++) cnt += isv[s.charAt(i) - 'a'];
        int best = cnt, start = 1;
        for (int i = k; i < n; i++) {
            cnt += isv[s.charAt(i) - 'a'] - isv[s.charAt(i - k) - 'a'];
            if (cnt >= best) {
                best = cnt;
                start = i - k + 2;
            }
        }
        System.out.println(best + " " + start);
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
