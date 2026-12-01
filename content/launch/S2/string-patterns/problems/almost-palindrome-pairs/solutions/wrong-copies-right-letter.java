import java.io.*;
import java.util.*;

public class Main {
    // Wrong: always repairs a pair by changing the LEFT letter into the right one. The count is
    // right and the word is a palindrome, but not the smallest: binod gives donod, not binib.
    static String solve(String w) {
        char[] s = w.toCharArray();
        int changes = 0;
        for (int i = 0, j = s.length - 1; i < j; i++, j--) {
            if (s[i] != s[j]) {
                s[i] = s[j];
                changes++;
            }
        }
        return changes + " " + new String(s);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(solve(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
