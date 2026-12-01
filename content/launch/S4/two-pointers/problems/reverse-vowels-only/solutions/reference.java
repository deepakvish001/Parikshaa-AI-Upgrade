import java.io.*;
import java.util.*;

public class Main {
    static boolean isVowel(char c) {
        // Both cases count: 'A' and 'a' are vowels, 'y' is not.
        return "aeiouAEIOU".indexOf(c) >= 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[] s = in.next().toCharArray();
        // l walks right from the start, r walks left from the end. Each pair of vowels they stop on swaps.
        int l = 0, r = n - 1;
        while (l < r) {
            if (!isVowel(s[l])) {
                l++;  // viz: skip-left
            } else if (!isVowel(s[r])) {
                r--;  // viz: skip-right
            } else {
                char t = s[l];  // viz: swap
                s[l] = s[r];
                s[r] = t;
                l++;
                r--;
            }
        }
        System.out.println(new String(s));
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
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
