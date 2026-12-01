import java.io.*;
import java.util.*;

public class Main {
    // Forgets to skip a letter that is already in the code, so a second copy is handled like a new
    // letter: it can be pushed again and the code gets the same letter twice.
    static String stallCode(String s) {
        int n = s.length();
        int[] last = new int[26];
        for (int i = 0; i < n; i++) last[s.charAt(i) - 'a'] = i;
        StringBuilder st = new StringBuilder();
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);
            while (st.length() > 0 && st.charAt(st.length() - 1) > c && last[st.charAt(st.length() - 1) - 'a'] > i)
                st.setLength(st.length() - 1);
            st.append(c);
        }
        return st.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(stallCode(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
