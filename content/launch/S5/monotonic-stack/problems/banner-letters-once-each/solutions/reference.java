import java.io.*;
import java.util.*;

public class Main {
    // last[c]: the last position of letter c. The stack holds the answer so far; a bigger letter on top
    // is thrown out for a smaller new letter only if a later copy of it is still coming.
    static String stallCode(String s) {
        int n = s.length();
        int[] last = new int[26];
        for (int i = 0; i < n; i++) last[s.charAt(i) - 'a'] = i;
        char[] st = new char[26];
        int top = 0;
        boolean[] used = new boolean[26];
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            if (used[c - 'a']) continue;
            while (top > 0 && st[top - 1] > c && last[st[top - 1] - 'a'] > i) {
                used[st[top - 1] - 'a'] = false;
                top--;  // viz: pop
            }
            st[top++] = c;
            used[c - 'a'] = true;  // viz: push
        }
        return new String(st, 0, top);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(stallCode(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
