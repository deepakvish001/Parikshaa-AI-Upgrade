import java.io.*;
import java.util.*;

// blocks and cur are set to 0 for every word, but best is a static field that is never
// set back. A word whose longest block is shorter than an earlier word's prints the old,
// larger value.
public class Main {
    static int best = 0;

    static boolean isVowel(char c) {
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = br.readLine().trim();
            int blocks = 0, cur = 0;
            for (int i = 0; i < s.length(); i++) {
                if (isVowel(s.charAt(i))) {
                    cur++;
                    if (cur == 1) blocks++;
                    best = Math.max(best, cur);
                } else {
                    cur = 0;
                }
            }
            out.append(blocks).append(' ').append(best).append('\n');
        }
        System.out.print(out);
    }
}
