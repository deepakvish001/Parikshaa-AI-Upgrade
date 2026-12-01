import java.io.*;
import java.util.*;

// Mistake: moves both pointers on every step, even when only one of them stands on a vowel.
// The vowel that was waiting for a partner is walked past and never swapped.
public class Main {
    static boolean isVowel(char c) {
        return "aeiouAEIOU".indexOf(c) >= 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[] s = in.next().toCharArray();
        int l = 0, r = n - 1;
        while (l < r) {
            if (isVowel(s[l]) && isVowel(s[r])) {
                char t = s[l];
                s[l] = s[r];
                s[r] = t;
            }
            l++;
            r--;
        }
        System.out.println(new String(s));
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
