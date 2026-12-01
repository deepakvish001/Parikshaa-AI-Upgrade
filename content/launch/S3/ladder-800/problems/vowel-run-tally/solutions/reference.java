import java.io.*;
import java.util.*;

public class Main {
    static boolean isVowel(char c) {
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = br.readLine().trim();
            // Local variables, set to 0 for every word.
            int blocks = 0, best = 0, cur = 0;
            for (int i = 0; i < s.length(); i++) {
                if (isVowel(s.charAt(i))) {
                    cur++;
                    if (cur == 1) blocks++;                                    // viz: start
                    best = Math.max(best, cur);
                } else {
                    cur = 0;
                }
            }
            out.append(blocks).append(' ').append(best).append('\n');          // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
