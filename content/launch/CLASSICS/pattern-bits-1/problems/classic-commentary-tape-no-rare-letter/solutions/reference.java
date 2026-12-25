import java.io.*;
import java.util.*;

public class Main {
    static int best, at;

    static void solve(char[] s, int k, int left, int right) {
        int[] count = new int[26];
        for (int i = left; i < right; i++) count[s[i] - 'a']++;  // viz: piece
        boolean clean = true;
        for (int c = 0; c < 26; c++)
            if (count[c] > 0 && count[c] < k) clean = false;
        if (clean) {
            if (right - left > best) {
                best = right - left;
                at = left + 1;
            }
            return;
        }
        int begin = left;
        for (int i = left; i <= right; i++) {
            if (i == right || count[s[i] - 'a'] < k) {
                if (i - begin >= k) solve(s, k, begin, i);
                begin = i + 1;
            }
        }
    }

    // Return {length, start} of the longest clip whose letters all occur at least k times, {0, 0} if none.
    static int[] longestClip(String s, int k) {
        best = 0;
        at = 0;
        if (s.length() >= k) solve(s.toCharArray(), k, 0, s.length());
        return new int[] {best, at};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] answer = longestClip(in.next(), k);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
