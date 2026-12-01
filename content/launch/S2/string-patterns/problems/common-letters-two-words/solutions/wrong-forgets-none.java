import java.io.*;
import java.util.*;

public class Main {
    // Wrong: finds the common letters correctly but returns the empty string when there are
    // none, so it prints an empty line instead of NONE.
    static String commonLetters(String a, String b) {
        boolean[] inA = new boolean[26], inB = new boolean[26];
        for (char ch : a.toCharArray()) inA[ch - 'a'] = true;
        for (char ch : b.toCharArray()) inB[ch - 'a'] = true;
        StringBuilder r = new StringBuilder();
        for (int c = 0; c < 26; c++) if (inA[c] && inB[c]) r.append((char) ('a' + c));
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            out.append(commonLetters(st.nextToken(), st.nextToken())).append('\n');
        }
        System.out.print(out);
    }
}
