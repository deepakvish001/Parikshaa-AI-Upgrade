import java.io.*;
import java.util.*;

// Mistake: keeps the letter totals in int. One letter can be tapped more than 2^31 - 1 times,
// for example 8 * 10^4 tries over a word of 2 * 10^5 copies of the same letter.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer tk = new StreamTokenizer(br);
        tk.resetSyntax();
        tk.wordChars('0', '9');
        tk.wordChars('a', 'z');
        tk.whitespaceChars(0, ' ');
        tk.nextToken();
        int t = Integer.parseInt(tk.sval);
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            tk.nextToken();
            int n = Integer.parseInt(tk.sval);
            tk.nextToken();
            int m = Integer.parseInt(tk.sval);
            tk.nextToken();
            String s = tk.sval;
            int[] stop = new int[n + 1];
            for (int i = 0; i < m; i++) {
                tk.nextToken();
                stop[Integer.parseInt(tk.sval)]++;
            }
            int[] total = new int[26];
            int run = 1;
            for (int k = n; k >= 1; k--) {
                run += stop[k];
                total[s.charAt(k - 1) - 'a'] += run;
            }
            for (int c = 0; c < 26; c++) out.append(total[c]).append(c == 25 ? '\n' : ' ');
        }
        System.out.print(out);
    }
}
