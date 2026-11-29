import java.io.*;
import java.util.*;

public class Main {
    // Bug: the key is the length and the first letter, not the letters themselves. "abc" and
    // "abd" share a key although they are not anagrams, and "abc" and "cab" get different keys.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.resetSyntax();
        st.wordChars('a', 'z');
        st.wordChars('0', '9');
        st.whitespaceChars(0, ' ');
        st.nextToken();
        int n = Integer.parseInt(st.sval);
        HashMap<String, Integer> cnt = new HashMap<>();
        int best = 0;
        for (int i = 0; i < n; i++) {
            st.nextToken();
            String w = st.sval;
            String key = w.length() + ":" + w.charAt(0);
            best = Math.max(best, cnt.merge(key, 1, Integer::sum));
        }
        System.out.println(cnt.size() + " " + best);
    }
}
