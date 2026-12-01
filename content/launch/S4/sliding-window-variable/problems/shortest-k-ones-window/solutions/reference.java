import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        char[] s = in.next().toCharArray();
        int ones = 0;          // lit lamps (1s) in the window s[l..r]
        int l = 0;
        int bestLen = n + 1;   // n + 1 means "no stretch found yet"
        int bestL = 0;
        for (int r = 0; r < n; r++) {
            if (s[r] == '1') ones++;
            while (ones > k) {   // 1 lit lamp too many: drop lamps from the left
                if (s[l] == '1') ones--;
                l++;
            }
            while (l <= r && s[l] == '0') l++;   // a shortest stretch never starts with an unlit lamp
            if (ones == k && s[r] == '1') {
                int length = r - l + 1;   // viz: cand
                if (length < bestLen || (length == bestLen && smaller(s, l, bestL, length))) {
                    bestLen = length;
                    bestL = l;   // viz: better
                }
            }
        }
        System.out.println(bestLen > n ? "NONE" : new String(s, bestL, bestLen));
    }

    // Is s[a..a+len-1] smaller than s[b..b+len-1] in dictionary order?
    static boolean smaller(char[] s, int a, int b, int len) {
        for (int i = 0; i < len; i++) {
            if (s[a + i] != s[b + i]) return s[a + i] < s[b + i];
        }
        return false;
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next() here.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
